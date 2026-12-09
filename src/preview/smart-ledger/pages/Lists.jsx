import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
  ArrowDownLeft, ArrowUpRight, BadgeDollarSign, Briefcase, BriefcaseBusiness, Car, Factory, FileText, Gavel, Landmark, Layers, Link2, MapPin, Plus,
  Receipt, Scale, Search, Store, UserCheck, UserSquare2, Users, UtensilsCrossed, Wallet,
} from 'lucide-react';
import { PNavLink, useDemoToast } from '../../kit';
import { Btn, Field, Filters, FormHero, Modal, PageHeader, Pagination, RowMenu, Section, StatCards, StatusBadge, TableWrap, yen } from '../ui';
import { ACCOUNTS, AUCTIONS, CAR_NAMES, CUSTOMERS, EMPLOYEES, INVOICES, RESTAURANTS, SALERS, SHOPS, carLabel } from '../data';

const contactCols = ['Sr', 'Name', 'Email', 'Phone', 'Bank', 'Account'];
const contactForm = ['Name', 'Email', 'Phone', 'Address', 'Bank Name', 'Account Number', 'Branch Code', 'Swift Code'];

const CARS = INVOICES.flatMap((o) => o.items).slice(0, 14);

const CONFIG = {
  customers: {
    section: 'Customers', title: 'Customer Management', subtitle: 'Manage client portfolios, contact profiles, banking credentials, and order volumes', add: 'Add Customer', tabs: true, search: 'Search customers...',
    stats: [
      { label: 'Total Customers', value: 48, icon: Users, color: 'blue', subtext: 'Registered client accounts' },
      { label: 'Active Buyers', value: 31, icon: UserCheck, color: 'emerald', subtext: 'Clients with orders' },
      { label: 'Total Orders', value: 96, icon: FileText, color: 'purple', subtext: 'Invoices linked to clients' },
      { label: 'Customer Volume', value: 41862300, isCurrency: true, icon: Wallet, color: 'amber', subtext: 'Total invoiced revenue' },
    ],
    cols: contactCols, rows: CUSTOMERS.map((c) => [c.name, c.email, c.phone, c.bank, c.account]),
    hero: ['violet', Users, 'Customer', 'Add Customer', 'Contact and bank details used when invoicing this customer.'], form: contactForm,
  },
  salers: {
    section: 'Customers', title: 'Saler Management', subtitle: 'Track registered sellers, auction vendors, payment credentials, and supply order volume', add: 'Add Saler', tabs: true, search: 'Search salers...',
    stats: [
      { label: 'Total Salers', value: 12, icon: UserSquare2, color: 'blue', subtext: 'Registered sellers' },
      { label: 'Active Salers', value: 7, icon: UserCheck, color: 'emerald', subtext: 'Sellers with orders' },
      { label: 'Handled Orders', value: 38, icon: FileText, color: 'purple', subtext: 'Purchase invoices' },
      { label: 'Sales Volume', value: 31905200, isCurrency: true, icon: Wallet, color: 'amber', subtext: 'Total purchase value' },
    ],
    cols: contactCols, rows: SALERS.map((c) => [c.name, c.email, c.phone, c.bank, c.account]),
    hero: ['violet', UserSquare2, 'Seller', 'Add Saler', 'Contact and bank details for people and companies you buy from.'], form: contactForm,
  },
  auctions: {
    section: 'Auctions', title: 'Auction Management', subtitle: 'Manage partner auction houses, bidding venues, fee structures, and order records', add: 'Add Auction', search: 'Search auctions...',
    filter: ['All Auction Types', ['USS', 'TAA', 'JU', 'CAA', 'Online']],
    stats: [
      { label: 'Auction Houses', value: AUCTIONS.length, icon: Gavel, color: 'blue', subtext: 'Registered auction partners' },
      { label: 'Active Venues', value: 5, icon: MapPin, color: 'emerald', subtext: 'Venues with orders' },
      { label: 'Auction Orders', value: 44, icon: FileText, color: 'purple', subtext: 'Total orders from auctions' },
      { label: 'Bidding Volume', value: 28470600, isCurrency: true, icon: Wallet, color: 'amber', subtext: 'Gross auction transactions' },
    ],
    cols: ['Sr', 'Name', 'Auction Type', 'Description'], rows: AUCTIONS.map((a) => [a.name, a.type, a.description]),
    hero: ['amber', Gavel, 'Auction house', 'Add Auction', 'Auction houses and tender sources you buy vehicles from.'], form: ['Name', 'Auction Type', 'Description'],
  },
  cars: {
    section: 'Collection', title: 'Vehicle Collection', subtitle: 'Manage inventory records of vehicles, makers, models, chassis numbers, and order links', search: 'Search cars...',
    stats: [
      { label: 'Total Vehicles', value: 212, icon: Car, color: 'blue', subtext: 'Vehicles in collection' },
      { label: 'Automotive Makers', value: 6, icon: Factory, color: 'emerald', subtext: 'Distinct manufacturers' },
      { label: 'Unique Models', value: CAR_NAMES.length, icon: Layers, color: 'purple', subtext: 'Catalog model variants' },
      { label: 'Assigned to Orders', value: 187, icon: Link2, color: 'amber', subtext: 'Vehicles linked to invoices' },
    ],
    cols: ['Sr', 'Company', 'Model', 'Chassis Number', 'Year'],
    rows: CARS.map((it) => { const [co, mo] = carLabel(it.carId).split(' - '); return [co, mo, it.chassis, it.year]; }),
    hero: ['sky', Car, 'Vehicle', 'Edit Car', 'Vehicles in your collection, with chassis, purchase and sale details.'], form: ['Car Name (Company - Model)', 'Chassis Number', 'Year', 'Description'],
  },
  categories: {
    section: 'Cars', title: 'Cars', subtitle: 'Configure vehicle makers, models, catalog descriptions, and vehicle groupings', add: 'Add Car Category', search: 'Search car category...',
    stats: [
      { label: 'Total Categories', value: CAR_NAMES.length, icon: Layers, color: 'blue', subtext: 'Catalog model entries' },
      { label: 'Unique Makers', value: 6, icon: Factory, color: 'emerald', subtext: 'Automotive manufacturers' },
      { label: 'Linked Vehicles', value: 212, icon: Car, color: 'purple', subtext: 'Vehicles under these categories' },
    ],
    cols: ['ID', 'Company', 'Model', 'Description'], rows: CAR_NAMES.map((c) => [c.company, c.model, c.description]),
    hero: ['sky', Car, 'Car name', 'Add New Car Category', 'Makes and models used across vehicles and invoices.'], form: ['Company', 'Car Name', 'Description'],
  },
  restaurants: {
    section: 'Restaurants', title: 'Restaurant Management', subtitle: 'Maintain restaurant partners and dining establishments for hospitality and meal expenditures', add: 'Add Restaurant', search: 'Search restaurants...',
    stats: [
      { label: 'Total Restaurants', value: RESTAURANTS.length, icon: UtensilsCrossed, color: 'blue', subtext: 'Registered dining establishments' },
      { label: 'Expense Visits', value: 27, icon: Receipt, color: 'emerald', subtext: 'Recorded dining receipts' },
      { label: 'Total Spent', value: 486300, isCurrency: true, icon: Wallet, color: 'amber', subtext: 'Total meal & dining expenses' },
    ],
    cols: ['Sr.', 'Name', 'Location', 'Description'], rows: [[RESTAURANTS[0], 'Kohoku, Yokohama', 'Staff dinners'], [RESTAURANTS[1], 'Minato Mirai, Yokohama', 'Client lunches'], [RESTAURANTS[2], 'Shin-Yokohama', 'Team events']],
    hero: ['amber', UtensilsCrossed, 'Restaurant', 'Add Restaurant', 'Restaurants used for meal and entertainment expenses.'], form: ['Name', 'Location', 'Description'],
  },
  'spare-parts': {
    section: 'Shops', title: 'Shops & Vendors', subtitle: 'Manage spare parts suppliers, repair shops, and parts procurement vendors', add: 'Add Shop', search: 'Search shops...',
    stats: [
      { label: 'Total Shops', value: SHOPS.length, icon: Store, color: 'blue', subtext: 'Registered vendors & suppliers' },
      { label: 'Purchases Recorded', value: 58, icon: Receipt, color: 'emerald', subtext: 'Parts invoices logged' },
      { label: 'Total Parts Spend', value: 1284600, isCurrency: true, icon: Wallet, color: 'amber', subtext: 'Cumulative procurement value' },
    ],
    cols: ['Sr.', 'Name', 'Address', 'Description'], rows: [[SHOPS[0], 'Kohoku, Yokohama', 'Batteries, tyres, brake parts'], [SHOPS[1], 'Tsuzuki, Yokohama', 'Accessories and fluids'], [SHOPS[2], 'Kawasaki', 'Body and lighting parts'], [SHOPS[3], 'Online', 'Tools and consumables']],
    hero: ['amber', Store, 'Shop', 'Add Shop', 'Shops and suppliers for spare parts and other purchases.'], form: ['Name', 'Address', 'Description'],
  },
  'company-accounts': {
    section: 'Accounts', title: 'Company Bank Accounts', subtitle: 'Manage corporate banking facilities, IBAN / SWIFT coordinates, and treasury balances', add: 'Add Account', search: 'Search accounts...',
    stats: [
      { label: 'Total Accounts', value: ACCOUNTS.length, icon: Landmark, color: 'blue', subtext: 'Active corporate bank ledgers' },
      { label: 'Total Inflow (Deposits)', value: 69243840, isCurrency: true, icon: ArrowDownLeft, color: 'emerald', subtext: 'Cumulative incoming bank transfers' },
      { label: 'Total Outflow (Withdrawals)', value: 51504330, isCurrency: true, icon: ArrowUpRight, color: 'rose', subtext: 'Cumulative outgoing payments' },
      { label: 'Net Balance', value: 17739510, isCurrency: true, icon: Scale, color: 'purple', subtext: 'Net cash position across accounts' },
    ],
    cols: ['Sr', 'Bank Name', 'Account Holder', 'Account Number', 'Branch Code', 'SWIFT Code'], rows: ACCOUNTS.map((a) => [a.bank, a.holder, a.number, a.branch, a.swift]),
    hero: ['emerald', Landmark, 'Bank account', 'Add Account', 'Company bank accounts used for transactions, expenses and invoices.'], form: ['Bank Name', 'Account Holder', 'Account Number', 'Branch Code', 'SWIFT Code'],
  },
  employees: {
    section: 'Employees', title: 'Employee Directory', subtitle: 'Manage workforce profiles, employment contracts, roles, and payroll eligibility', add: 'Add Employee', search: 'Search name, email, phone...',
    filter: ['All Roles', [...new Set(EMPLOYEES.map((e) => e.role))]],
    stats: [
      { label: 'Total Headcount', value: EMPLOYEES.length, icon: Users, color: 'blue', subtext: 'Registered team members' },
      { label: 'Active Staff', value: 5, icon: UserCheck, color: 'emerald', subtext: '1 currently inactive' },
      { label: 'Departments / Roles', value: 6, icon: Briefcase, color: 'purple', subtext: 'Distinct job assignments' },
      { label: 'Base Monthly Payroll', value: 1510000, isCurrency: true, icon: BadgeDollarSign, color: 'amber', subtext: 'Cumulative active base salaries' },
    ],
    cols: ['#', 'Name', 'Email / Phone', 'Role', 'Start Month', 'Basic Salary', 'Req. Hrs/Day', 'Commuting (¥)', 'Dependents', 'Status'],
    rows: EMPLOYEES.map((e) => [e.name, `${e.email}\n${e.phone}`, e.role, e.start, yen(e.basic), e.hours.toFixed(1), yen(e.commute), e.dependents, { status: e.status }]),
    hero: ['rose', BriefcaseBusiness, 'Team member', 'Add Employee', 'Personal details, contract and pay settings for this employee.'],
    form: ['Name *', 'Email *', 'Phone *', 'Role *', 'Employment Start Month *', 'Basic Salary (¥) *', 'Required Hours / Day (hrs) *', 'Commuting Allowance (¥)', 'Dependents Count', 'Address'],
  },
};

function ContactsTabs() {
  return (
    <div className="mb-2 inline-flex gap-1 rounded-xl bg-[#f1f5f9] p-1">
      {[['customers', 'Customers', Users], ['salers', 'Salers', UserSquare2]].map(([to, l, I]) => (
        <PNavLink key={to} to={to} className={({ isActive }) => `inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[0.8rem] font-bold ${isActive ? 'bg-[#18181c] text-[#D7F24B]' : 'text-[#475569]'}`}>
          <I size={14} /> {l}
        </PNavLink>
      ))}
    </div>
  );
}

export default function ListPage() {
  const { pathname } = useLocation();
  const key = pathname.split('/').filter(Boolean).pop();
  const cfg = CONFIG[key] || CONFIG.customers;
  const toast = useDemoToast();
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(false);
  const [tone, HeroIcon, eyebrow, heroTitle, heroSub] = cfg.hero;
  const rows = cfg.rows.filter((r) => !q || r.join(' ').toLowerCase().includes(q.toLowerCase()));

  return (
    <div key={key}>
      <PageHeader
        title={cfg.section}
        subtitle={cfg.subtitle}
        tabs={cfg.tabs ? <ContactsTabs /> : null}
        actions={cfg.add ? <Btn onClick={() => setOpen(true)} className="min-w-[200px]"><Plus size={16} /> {cfg.add}</Btn> : null}
      />
      <StatCards items={cfg.stats} />
      <Section>
        <Filters>
          <div className="relative min-w-[240px] flex-1">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#94a3b8]" />
            <input className="sl-input !pl-10" placeholder={cfg.search} value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
          {cfg.filter && (
            <select className="sl-select !w-[200px]"><option>{cfg.filter[0]}</option>{cfg.filter[1].map((f) => <option key={f}>{f}</option>)}</select>
          )}
        </Filters>
        <TableWrap>
          <table className="sl-table sl-first-center">
            <thead><tr>{cfg.cols.map((c) => <th key={c}>{c}</th>)}<th style={{ width: 60 }}>Actions</th></tr></thead>
            <tbody>
              {rows.length === 0 && <tr><td colSpan={cfg.cols.length + 1} className="!py-14 text-center text-[#6b7080]">No records found</td></tr>}
              {rows.map((r, i) => (
                <tr key={i}>
                  <td>{i + 1}</td>
                  {r.map((v, j) => (
                    <td key={j} className={j === 0 ? 'font-semibold' : 'text-[#334155]'}>
                      {v && typeof v === 'object' ? <StatusBadge status={v.status} /> : String(v).includes('\n') ? String(v).split('\n').map((s, k) => <div key={k} className={k ? 'text-[11.5px] text-[#6b7080]' : ''}>{s}</div>) : v}
                    </td>
                  ))}
                  <td>
                    <RowMenu items={[
                      ...(key === 'employees' ? [{ label: '📊 Salary Report', onClick: () => toast('Monthly payslip and annual report open here', 'info') }] : []),
                      { label: '✏️ Edit', onClick: () => setOpen(true) },
                      { label: '🗑️ Delete', danger: true, onClick: () => toast('Record deleted') },
                    ]}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </TableWrap>
        <Pagination total={cfg.rows.length} />
      </Section>

      <Modal open={open} onClose={() => setOpen(false)} width={680}>
        <FormHero compact tone={tone} icon={HeroIcon} eyebrow={eyebrow} title={heroTitle} subtitle={heroSub} onClose={() => setOpen(false)} />
        <form className="grid gap-4 p-6 sm:grid-cols-2" onSubmit={(e) => { e.preventDefault(); setOpen(false); toast('Saved successfully'); }}>
          {cfg.form.map((f) => (
            <Field key={f} label={f} className={f === 'Description' || f === 'Address' ? 'sm:col-span-2' : ''}>
              {f.startsWith('Car Name') ? (
                <select className="sl-select"><option value="">Select Car Name</option>{CAR_NAMES.map((c) => <option key={c.id}>{c.company} - {c.model}</option>)}</select>
              ) : f === 'Description' || f === 'Address' ? <textarea rows={2} className="sl-input" /> : <input className="sl-input" />}
            </Field>
          ))}
          {key === 'employees' && <label className="flex items-center gap-2 text-[0.85rem] sm:col-span-2"><input type="checkbox" className="accent-[#18181c]" /> Employment Insurance Exempt</label>}
          <div className="flex justify-end gap-3 sm:col-span-2">
            <Btn variant="secondary" onClick={() => setOpen(false)}>Cancel</Btn>
            <button type="submit" className="h-11 rounded-xl bg-[#18181c] px-5 text-[0.875rem] font-semibold text-white hover:bg-[#D7F24B] hover:text-[#18181c]">Save</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
