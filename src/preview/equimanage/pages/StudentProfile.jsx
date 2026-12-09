import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Phone, IdCard, MapPin, ShieldCheck, BookOpen, UserRound, SquarePen } from 'lucide-react';
import { usePreviewPath, useDemoToast } from '../../kit';
import { Content, PageHeader, BackBtn, Pill, Btn, cardCls, InfoTile, Table, Tr, Td, expColor, Empty } from '../ui';
import { students, enrollmentsFor, stuId, avatarColor, initials } from '../data';

function SectionCard({ icon: Icon, tone, title, sub, children }) {
  return (
    <div className={`${cardCls} mb-6`}>
      <div className="flex items-center gap-2.5 px-6 py-5 border-b border-[#e5e7eb]">
        <div className={`w-[38px] h-[38px] rounded-[10px] flex items-center justify-center ${tone}`}><Icon size={16} /></div>
        <div>
          <h4 className="text-[15px] font-bold">{title}</h4>
          <span className="text-[12px] text-[#9ca3af]">{sub}</span>
        </div>
      </div>
      {children}
    </div>
  );
}

export default function StudentProfile() {
  const { id } = useParams();
  const p = usePreviewPath();
  const navigate = useNavigate();
  const toast = useDemoToast();
  const s = students.find((x) => String(x.id) === id) || students[0];
  const enrollments = enrollmentsFor(s.id);

  return (
    <Content>
      <PageHeader title="Student Profile" sub={`${stuId(s.id)} · Admitted ${s.admission_date}`} back={<BackBtn onClick={() => navigate(p('students'))} />}>
        <Pill color={s.is_active ? 'green' : 'red'} className="!text-[13px] !px-3.5 !py-1.5">{s.is_active ? 'Active Student' : 'Inactive Student'}</Pill>
        <Btn variant="outline" onClick={() => toast('The edit form would open here.', 'info')}><SquarePen size={13} /> Edit</Btn>
      </PageHeader>

      <div className="grid grid-cols-1 xl:grid-cols-[1fr_2fr] gap-6">
        <div className={`${cardCls} p-7 h-fit flex flex-col items-center text-center`}>
          <div className="w-[110px] h-[110px] rounded-full border-4 border-[#f3f4f6] flex items-center justify-center text-white text-[36px] font-bold shadow-[0_8px_28px_rgba(0,0,0,.12)]" style={{ background: avatarColor(s.id) }}>
            {initials(s.name)}
          </div>
          <h3 className="text-[20px] font-bold mt-4">{s.name}</h3>
          <div className="text-[12px] text-[#9ca3af] mt-1">{stuId(s.id)}</div>
          <div className="w-full mt-6 flex flex-col gap-3 text-left">
            <div className="flex justify-between items-center py-2.5 border-b border-[#f3f4f6]">
              <span className="text-[12.5px] text-[#9ca3af] font-medium">Experience Level</span>
              <Pill color={expColor(s.experience_level)}>{s.experience_level}</Pill>
            </div>
            <div className="flex justify-between items-center py-2.5 border-b border-[#f3f4f6]">
              <span className="text-[12.5px] text-[#9ca3af] font-medium">Age</span>
              <span className="text-[13.5px] font-semibold">{s.age} years</span>
            </div>
            <div className="flex justify-between items-center py-2.5">
              <span className="text-[12.5px] text-[#9ca3af] font-medium">Blood Group</span>
              <span className="text-[13.5px] font-semibold text-[#dc2626]">{s.blood_group || '—'}</span>
            </div>
          </div>
        </div>

        <div>
          <SectionCard icon={Phone} tone="bg-[#eff6ff] text-[#3b82f6]" title="Personal & Contact Details" sub="Identity and direct reachability info">
            <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <InfoTile label="Phone Number"><span className="flex items-center gap-2"><Phone size={13} className="text-[#3b82f6]" />{s.phone_number}</span></InfoTile>
              <InfoTile label="National CNIC"><span className="flex items-center gap-2"><IdCard size={13} className="text-[#a855f7]" />{s.cnic}</span></InfoTile>
              <div className="sm:col-span-2"><InfoTile label="Residential Address"><span className="flex items-center gap-2"><MapPin size={13} className="text-[#f97316]" />{s.address}</span></InfoTile></div>
            </div>
          </SectionCard>

          <SectionCard icon={ShieldCheck} tone="bg-[#f0fdfa] text-[#0d9488]" title="Emergency & Guardian Information" sub="Next of kin records">
            <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <InfoTile label="Guardian Name">{s.guardian_name}</InfoTile>
              <InfoTile label="Relation"><Pill color="blue">{s.guardian_relation || 'Guardian'}</Pill></InfoTile>
              <InfoTile label="Guardian Contact">{s.guardian_contact}</InfoTile>
              <InfoTile label="Guardian CNIC">{s.guardian_cnic}</InfoTile>
            </div>
          </SectionCard>

          <SectionCard icon={BookOpen} tone="bg-[#faf5ff] text-[#a855f7]" title="Enrolled Courses" sub={`${enrollments.length} enrollment${enrollments.length !== 1 ? 's' : ''} on record`}>
            {enrollments.length === 0 ? (
              <Empty icon={UserRound} text="This student isn't enrolled in any courses yet." />
            ) : (
              <Table head={['Course', 'Start Date', 'End Date', 'Status']} minW={520}>
                {enrollments.map((e) => (
                  <Tr key={e.course}>
                    <Td className="font-semibold">{e.course}</Td>
                    <Td>{e.start_date}</Td>
                    <Td>{e.end_date}</Td>
                    <Td><Pill color={e.status === 'active' ? 'blue' : 'orange'}>{e.status === 'active' ? 'Active' : 'Passed'}</Pill></Td>
                  </Tr>
                ))}
              </Table>
            )}
          </SectionCard>
        </div>
      </div>
    </Content>
  );
}
