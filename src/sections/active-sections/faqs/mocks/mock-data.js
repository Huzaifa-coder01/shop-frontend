// ----------------------------------------------------------------------
// Placeholder FAQ content for the Spiltz mobile app, editable here until
// this is wired up to a real content API. Covers the core concepts admins
// most often get asked about: groups, Instant vs Fund mode, virtual cards,
// fees, refunds/disputes, and wallet security.
// ----------------------------------------------------------------------

export const FAQS_DATA = [
  {
    id: 'faq-1',
    value: 'panel1',
    heading: 'What is New Insaf and how does it work?',
    detail:
      'New Insaf lets you split bills, share expenses, and manage group payments with friends, family, or roommates. Create a group, add members, and use Instant Mode or Fund Mode to collect or share money — New Insaf keeps track of who owes what so nobody has to chase anyone down.',
  },
  {
    id: 'faq-2',
    value: 'panel2',
    heading: "What's the difference between Instant Mode and Fund Mode?",
    detail:
      'Instant Mode is for one-off payments that settle immediately, like splitting a dinner bill — everyone pays their share right away. Fund Mode is for an ongoing shared pot (like a household or trip fund) that members top up over time and the group draws from as needed.',
  },
  {
    id: 'faq-3',
    value: 'panel3',
    heading: 'How do I create or join a group?',
    detail:
      "Tap \"Create Group\" from the home screen, give it a name and icon, then invite members by phone number or email. To join an existing group, accept the invite link or code shared by the group admin.",
  },
  {
    id: 'faq-4',
    value: 'panel4',
    heading: 'What are virtual cards and how do I get one?',
    detail:
      'Virtual cards let you spend directly from your New Insaf wallet or a group fund without linking a separate bank card. You can issue one from the Cards tab, set a spend limit, and freeze or cancel it at any time if it\'s lost or no longer needed.',
  },
  {
    id: 'faq-5',
    value: 'panel5',
    heading: 'How are fees calculated on transactions?',
    detail:
      'New Insaf charges a small service fee on completed transactions to cover payment processing — the exact rate depends on the payment method and is always shown before you confirm. Fund Contributions and Virtual Card payments may have a different fee rule than Instant Payments.',
  },
  {
    id: 'faq-6',
    value: 'panel6',
    heading: 'What happens if a payment fails or gets refunded?',
    detail:
      'If a payment fails (for example due to insufficient funds or a declined card), the member is notified and can retry from the transaction details screen. Refunded transactions return the amount to the payer, and any fee collected on that transaction is refunded as well.',
  },
  {
    id: 'faq-7',
    value: 'panel7',
    heading: 'How do I dispute a transaction or report suspicious activity?',
    detail:
      'Open the transaction from your activity feed and select "Raise a dispute", or contact support directly with the transaction ID. Our team reviews flagged transactions and groups for fraud or unusual activity and will follow up with you on the outcome.',
  },
  {
    id: 'faq-8',
    value: 'panel8',
    heading: 'Is my wallet balance safe?',
    detail:
      'Yes — wallet balances are held securely and are never accessible to other group members beyond what you choose to contribute or spend. We also monitor for suspicious login activity and let you freeze your virtual cards instantly from the app if something looks wrong.',
  },
];
