import { rolloutLabel } from '../feature-flags-config';
import {
  getBranding,
  getFlags,
  getKillSwitches,
  getLegalDocuments,
  getLocalization,
  getPlatformControls,
  getStandards,
  publishDocument,
  setKilled,
  toggleFlag,
  toggleMaintenance,
} from './mock-data';

const row = (fields) => ({ scope: 'Global', version: null, value: '—', action: null, ...fields });

function flagRows() {
  return getFlags().map((flag) => {
    const staged = flag.rollout > 0 && flag.rollout < 100;

    return row({
      id: flag.id,
      name: flag.name,
      subtitle: flag.subtitle,
      type: 'Feature Flag',
      scope: flag.scope,
      value: rolloutLabel(flag),
      rollout: flag.rollout,
      status: !flag.enabled ? 'Off' : staged ? 'Staged' : 'On',
      severity: !flag.enabled ? 'off' : staged ? 'staged' : 'live',
      owner: flag.owner,
      updatedAt: flag.updatedAt,
      updatedBy: flag.updatedBy,
      action: flag.enabled ? 'disable' : 'enable',
      raw: flag,
    });
  });
}

function killSwitchRows() {
  return getKillSwitches().map((item) =>
    row({
      id: item.id,
      name: item.name,
      subtitle: item.subtitle,
      type: 'Feature Flag',
      scope: item.scope,
      value: item.killed ? 'Stopped' : 'Running',
      status: item.killed ? 'Killed' : 'Armed',
      severity: item.killed ? 'critical' : 'live',
      owner: item.owner,
      updatedAt: item.updatedAt,
      updatedBy: item.updatedBy,
      action: item.killed ? 'restore' : 'kill',
      isKillSwitch: true,
      raw: item,
    })
  );
}

function brandingRows() {
  return getBranding().map((item) =>
    row({
      id: item.id,
      name: item.name,
      subtitle: item.subtitle,
      type: 'Branding',
      scope: item.scope,
      value: item.value,
      status: 'Configured',
      severity: 'live',
      owner: item.updatedBy,
      updatedAt: item.updatedAt,
      updatedBy: item.updatedBy,
      raw: item,
    })
  );
}

function localizationRows() {
  return getLocalization().map((item) =>
    row({
      id: item.id,
      name: item.name,
      subtitle: item.subtitle,
      type: 'Localization',
      scope: item.scope,
      value: item.value,
      status: 'Configured',
      severity: 'live',
      owner: item.updatedBy,
      updatedAt: item.updatedAt,
      updatedBy: item.updatedBy,
      raw: item,
    })
  );
}

function legalRows() {
  return getLegalDocuments().map((document) => {
    const draft = document.state === 'Draft';

    return row({
      id: document.id,
      name: document.name,
      subtitle: document.subtitle,
      type: 'Legal',
      scope: document.scope,
      value: draft ? 'Awaiting publication' : 'In force',
      version: document.version,
      status: document.state,
      severity: draft ? 'attention' : 'live',
      owner: document.updatedBy,
      updatedAt: document.updatedAt,
      updatedBy: document.updatedBy,
      action: draft ? 'publish' : null,
      raw: document,
    });
  });
}

function platformRows() {
  return getPlatformControls().map((control) => {
    const maintenanceOn = control.id === 'PLT-01' && control.enabled;
    const isStaging = control.id === 'PLT-03' && control.detail.environment !== 'Production';

    return row({
      id: control.id,
      name: control.name,
      subtitle: control.subtitle,
      type: 'Platform',
      scope: control.scope,
      value: control.value,
      status: maintenanceOn ? 'Maintenance on' : isStaging ? 'Staging' : control.value,
      severity: maintenanceOn ? 'critical' : isStaging ? 'attention' : 'live',
      owner: control.updatedBy,
      updatedAt: control.updatedAt,
      updatedBy: control.updatedBy,
      action: control.id === 'PLT-01' ? (control.enabled ? 'disable' : 'enable') : null,
      raw: control,
    });
  });
}

function standardRows() {
  return getStandards().map((standard) =>
    row({
      id: standard.id,
      name: standard.name,
      subtitle: standard.subtitle,
      type: 'Standards',
      scope: standard.scope,
      value: standard.value,
      status: 'Enforced',
      severity: 'live',
      owner: standard.updatedBy,
      updatedAt: standard.updatedAt,
      updatedBy: standard.updatedBy,
      raw: standard,
    })
  );
}

export function getSettings() {
  return [...flagRows(), ...killSwitchRows(), ...brandingRows(), ...localizationRows(), ...legalRows(), ...platformRows(), ...standardRows()];
}

export function runSettingAction(item, actor = 'Super Admin') {
  if (item.action === 'kill') {
    setKilled(item.id, true, actor);
    return `${item.name} stopped`;
  }

  if (item.action === 'restore') {
    setKilled(item.id, false, actor);
    return `${item.name} back online`;
  }

  if (item.action === 'publish') {
    publishDocument(item.id, actor);
    return `${item.name} ${item.version} published`;
  }

  if (item.type === 'Platform') {
    toggleMaintenance(item.id, actor);
    return item.raw.enabled ? 'Maintenance mode turned off' : 'Maintenance mode turned on';
  }

  if (item.type === 'Feature Flag') {
    toggleFlag(item.id, actor);
    return `${item.name} turned ${item.raw.enabled ? 'off' : 'on'}`;
  }

  return null;
}

// Only a staged-rollout flag exposes the percentage slider in the modal
export const canStage = (item) => item.type === 'Feature Flag' && !item.isKillSwitch;
