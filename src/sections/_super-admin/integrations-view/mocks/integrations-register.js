// ----------------------------------------------------------------------
// THE REGISTER
//
// One row per integration, whatever kind it is. Each adapter maps its
// source record onto the shared shape the table and the detail modal
// read, and keeps `raw` so the modal can show the type-specific detail
// without every type needing its own column.
//
// Gateways come from Commission Master; credentials, webhooks and rate
// limits from System Health. Acting on a row writes back to whichever
// module owns the record, so the panel never contradicts itself.
// ----------------------------------------------------------------------

import { isKeyOverdue } from 'src/sections/_super-admin/commission-master-view/commission-master-config';
import { getGateways, saveGateways } from 'src/sections/_super-admin/commission-master-view/mocks/mock-finance';
import { getCredentialStatus, isReplayable } from 'src/sections/_super-admin/system-health-view/system-health-config';
import {
  WEBHOOK_ENDPOINTS,
  getCredentials,
  getDeliveries,
  getRateLimits,
  replayDeliveries,
  revokeCredential,
  rotateCredential,
  toggleRateLimit,
} from 'src/sections/_super-admin/system-health-view/mocks/mock-system-health';

import { getDaysSince } from '../integrations-config';
import { getApiClients, getDevices, getEncryptionKeys, retireEncryptionKey, rotateEncryptionKey, setClientStatus, setDeviceStatus } from './mock-integrations';

// ----------------------------------------------------------------------

const row = (fields) => ({ provider: '—', owner: '—', rotatedAt: null, rotationDays: null, action: null, ...fields });

// --- 1. gateway accounts ---
function gatewayRows() {
  return getGateways().map((gateway) => {
    const overdue = isKeyOverdue(gateway);

    return row({
      id: gateway.id,
      name: gateway.name,
      subtitle: `${gateway.type} · ${gateway.countries}`,
      type: 'Gateway',
      provider: gateway.name,
      owner: 'Finance',
      status: overdue ? 'Key overdue' : gateway.status,
      severity: gateway.status === 'Disabled' ? 'disabled' : overdue ? 'critical' : gateway.healthy ? 'healthy' : 'attention',
      rotatedAt: gateway.keyRotatedAt,
      rotationDays: gateway.rotationDays,
      lastActivityAt: gateway.keyRotatedAt,
      action: gateway.status === 'Disabled' ? null : 'rotate',
      raw: gateway,
    });
  });
}

// --- 2. third-party credentials ---
function credentialRows() {
  return getCredentials().map((credential) => {
    const status = getCredentialStatus(credential);

    return row({
      id: credential.id,
      name: credential.provider,
      subtitle: credential.purpose,
      type: 'Credential',
      provider: credential.provider,
      owner: credential.owner,
      status,
      severity: status === 'Active' ? 'healthy' : status === 'Rotation due' ? 'attention' : status === 'Expired' ? 'critical' : 'disabled',
      rotatedAt: credential.rotatedAt,
      rotationDays: credential.rotationDays,
      lastActivityAt: credential.lastUsedAt,
      action: credential.revoked ? null : 'rotate',
      raw: credential,
    });
  });
}

// --- 3. webhooks ---
function webhookRows() {
  const deliveries = getDeliveries();

  return WEBHOOK_ENDPOINTS.map((endpoint) => {
    const pending = deliveries.filter((delivery) => delivery.endpointId === endpoint.id && isReplayable(delivery));
    const failing = endpoint.successRatePct < 95;

    return row({
      id: endpoint.id,
      name: endpoint.name,
      subtitle: endpoint.url,
      type: 'Webhook',
      provider: endpoint.direction === 'inbound' ? 'Inbound' : 'Outbound',
      owner: 'Engineering',
      status: !endpoint.enabled ? 'Disabled' : failing ? 'Failing' : 'Delivering',
      severity: !endpoint.enabled ? 'disabled' : failing ? 'attention' : 'healthy',
      rotatedAt: endpoint.secretRotatedAt,
      rotationDays: 90,
      lastActivityAt: deliveries.find((delivery) => delivery.endpointId === endpoint.id)?.sentAt ?? null,
      action: pending.length ? 'replay' : null,
      pendingIds: pending.map((delivery) => delivery.id),
      deliveries: deliveries.filter((delivery) => delivery.endpointId === endpoint.id),
      raw: endpoint,
    });
  });
}

// --- 4. rate limits ---
function rateLimitRows() {
  return getRateLimits().map((rule) =>
    row({
      id: rule.id,
      name: rule.target,
      subtitle: rule.note ?? `${rule.limit} requests per ${rule.window}`,
      type: 'Rate Limit',
      provider: rule.scope === 'endpoint' ? 'Endpoint' : 'Client',
      owner: 'Engineering',
      status: !rule.enabled ? 'Disabled' : rule.usagePct >= 80 ? 'Near limit' : 'Enforcing',
      severity: !rule.enabled ? 'disabled' : rule.usagePct >= 80 ? 'attention' : 'healthy',
      lastActivityAt: null,
      raw: rule,
    })
  );
}

// --- 5. API clients and registered devices ---
function clientRows() {
  const softwareClients = getApiClients().map((client) =>
    row({
      id: client.id,
      name: client.name,
      subtitle: `${client.clientId} · ${client.scopes.length} scope${client.scopes.length === 1 ? '' : 's'}`,
      type: 'API Client',
      provider: client.type,
      owner: client.owner,
      status: client.status,
      severity: client.status === 'Active' ? 'healthy' : client.status === 'Suspended' ? 'attention' : 'disabled',
      rotatedAt: client.secretRotatedAt,
      rotationDays: 180,
      lastActivityAt: client.lastSeenAt,
      action: client.status === 'Active' ? 'suspend' : client.status === 'Suspended' ? 'restore' : null,
      raw: client,
    })
  );

  const hardwareDevices = getDevices().map((device) =>
    row({
      id: device.id,
      name: device.label,
      subtitle: `${device.kind} · ${device.city} · v${device.appVersion}`,
      type: 'API Client',
      provider: 'Device',
      owner: device.clientId,
      status: device.status,
      severity: device.status === 'Trusted' ? 'healthy' : device.status === 'Pending' ? 'attention' : 'critical',
      lastActivityAt: device.lastSeenAt,
      raw: device,
    })
  );

  return [...softwareClients, ...hardwareDevices];
}

// --- 6. encryption keys ---
function encryptionKeyRows() {
  return getEncryptionKeys().map((key) => {
    const age = getDaysSince(key.rotatedAt);
    const due = !key.retiredAt && !key.compromised && age != null && age >= (key.rotationDays ?? 365);

    return row({
      id: key.id,
      name: key.alias,
      subtitle: key.purpose,
      type: 'Encryption Key',
      provider: key.provider,
      owner: 'Security',
      status: key.compromised ? 'Compromised' : key.retiredAt ? 'Retired' : due ? 'Rotation due' : 'Active',
      severity: key.compromised ? 'critical' : key.retiredAt ? 'disabled' : due ? 'attention' : 'healthy',
      rotatedAt: key.rotatedAt,
      rotationDays: key.rotationDays,
      lastActivityAt: key.rotatedAt,
      action: key.retiredAt ? null : 'rotate',
      raw: key,
    });
  });
}

export function getIntegrations() {
  return [...gatewayRows(), ...credentialRows(), ...webhookRows(), ...rateLimitRows(), ...clientRows(), ...encryptionKeyRows()];
}

// ----------------------------------------------------------------------
// One entry point per verb, so the list and the modal never need to know
// which module owns which record.
// ----------------------------------------------------------------------

export function runIntegrationAction(item) {
  if (item.type === 'Gateway') {
    saveGateways(
      getGateways().map((gateway) =>
        gateway.id === item.id ? { ...gateway, keyRotatedAt: new Date().toISOString(), apiKeyLast4: Math.random().toString(16).slice(2, 6) } : gateway
      )
    );
    return `${item.name} API key rotated`;
  }

  if (item.type === 'Credential') {
    rotateCredential(item.id, 'Super Admin', 'Rotated from Integrations');
    return `${item.name} credential rotated`;
  }

  if (item.type === 'Webhook') {
    const count = item.pendingIds?.length ?? 0;
    replayDeliveries(item.pendingIds ?? []);
    return `${count} deliver${count === 1 ? 'y' : 'ies'} replayed for ${item.name}`;
  }

  if (item.type === 'Encryption Key') {
    rotateEncryptionKey(item.id, 'Super Admin', 'Rotated from Integrations');
    return `${item.name} rotated to version ${(item.raw.version ?? 0) + 1}`;
  }

  if (item.type === 'API Client') {
    if (item.action === 'suspend') {
      setClientStatus(item.id, 'Suspended');
      return `${item.name} suspended`;
    }

    setClientStatus(item.id, 'Active');
    return `${item.name} restored`;
  }

  return null;
}

// Revoking is destructive, so it is only offered from the detail modal
export function revokeIntegration(item) {
  if (item.type === 'Credential') {
    revokeCredential(item.id);
    return `${item.name} credential revoked`;
  }

  if (item.type === 'API Client') {
    if (item.provider === 'Device') {
      setDeviceStatus(item.id, 'Blocked');
      return `${item.name} blocked`;
    }

    setClientStatus(item.id, 'Revoked');
    return `${item.name} revoked`;
  }

  if (item.type === 'Encryption Key') {
    retireEncryptionKey(item.id);
    return `${item.name} retired`;
  }

  if (item.type === 'Rate Limit') {
    toggleRateLimit(item.id);
    return `${item.name} limit toggled`;
  }

  return null;
}

// Which types can be revoked at all — the modal hides the button otherwise
export const canRevoke = (item) => {
  if (item.type === 'Credential') return !item.raw.revoked;
  if (item.type === 'API Client') return item.status !== 'Revoked' && item.status !== 'Blocked';
  if (item.type === 'Encryption Key') return !item.raw.retiredAt;
  if (item.type === 'Rate Limit') return true;
  return false;
};

export const revokeLabel = (item) => {
  if (item.type === 'API Client') return item.provider === 'Device' ? 'Block Device' : 'Revoke Client';
  if (item.type === 'Encryption Key') return 'Retire Key';
  if (item.type === 'Rate Limit') return item.raw.enabled ? 'Disable Limit' : 'Enable Limit';
  return 'Revoke';
};
