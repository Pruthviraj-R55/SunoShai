import { useState } from 'react';
import { AlertCircle, Edit3, PhoneCall, ShieldAlert, UserPlus, Users } from 'lucide-react';
import { UIStrings } from '../i18n/translations';
import { FamilyContact } from '../types';

interface EmergencyPanelProps {
  strings: UIStrings;
  familyContact: FamilyContact | null;
  onSaveFamilyContact: (contact: FamilyContact) => void;
}

export function EmergencyPanel({
  strings,
  familyContact,
  onSaveFamilyContact
}: EmergencyPanelProps) {
  const [showUrgentSteps, setShowUrgentSteps] = useState(false);
  const [isEditingFamily, setIsEditingFamily] = useState(false);
  const [nameInput, setNameInput] = useState(familyContact?.name ?? '');
  const [phoneInput, setPhoneInput] = useState(familyContact?.phone ?? '');

  const handleOpenEdit = () => {
    setNameInput(familyContact?.name ?? '');
    setPhoneInput(familyContact?.phone ?? '');
    setIsEditingFamily(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = nameInput.trim();
    const cleanPhone = phoneInput.trim();
    if (!cleanName || !cleanPhone) return;
    onSaveFamilyContact({ name: cleanName, phone: cleanPhone });
    setIsEditingFamily(false);
  };

  return (
    <section
      aria-labelledby="emergency-heading"
      className="space-y-5 rounded-2xl border-2 border-[#D9D3C5] bg-white p-5 shadow-sm sm:p-6"
    >
      <div>
        <h2 id="emergency-heading" className="text-[22px] font-bold text-[#1A1F1C]">
          {strings.emergencyHeading}
        </h2>
        <p className="mt-1 text-[18px] text-[#434D47]">{strings.emergencySubheading}</p>
      </div>

      <div>
        <button
          type="button"
          onClick={() => setShowUrgentSteps((prev) => !prev)}
          aria-expanded={showUrgentSteps}
          className="flex w-full min-h-[56px] items-center justify-center gap-3 rounded-xl border-2 border-[#B45309] bg-[#FEF3C7] px-4 py-3 text-center text-[19px] font-bold text-[#78350F] transition-colors hover:bg-[#FDE68A]"
        >
          <ShieldAlert className="h-6 w-6 shrink-0" aria-hidden="true" />
          <span>{strings.alreadySharedButton}</span>
        </button>

        {showUrgentSteps && (
          <div
            role="alert"
            className="mt-3 space-y-3 rounded-xl border-2 border-[#991B1B] bg-[#FEF2F2] p-5 text-[#7F1D1D]"
          >
            <div className="flex items-center gap-2.5 text-[21px] font-extrabold">
              <AlertCircle className="h-6 w-6 shrink-0" aria-hidden="true" />
              <span>{strings.alreadySharedTitle}</span>
            </div>
            <ol className="list-decimal space-y-2.5 pl-6 text-[19px] font-medium text-[#1A1F1C]">
              {strings.alreadySharedSteps.map((step, index) => (
                <li key={index}>{step}</li>
              ))}
            </ol>
            <button
              type="button"
              onClick={() => setShowUrgentSteps(false)}
              className="mt-2 min-h-[48px] rounded-lg border border-[#991B1B] bg-white px-4 py-2 text-[17px] font-bold text-[#991B1B] hover:bg-[#FEF2F2]"
            >
              {strings.alreadySharedClose}
            </button>
          </div>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col justify-between rounded-xl border border-[#D9D3C5] bg-[#FAF8F3] p-4">
          <div>
            <h3 className="text-[20px] font-bold text-[#1A1F1C]">{strings.helplineTitle}</h3>
            <p className="mt-1.5 text-[17px] text-[#434D47]">{strings.helplineDesc}</p>
          </div>
          <a
            href="tel:1930"
            className="mt-4 inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#991B1B] px-4 py-3 text-[19px] font-bold text-white transition-colors hover:bg-[#7F1D1D]"
          >
            <PhoneCall className="h-5 w-5" aria-hidden="true" />
            <span>{strings.call1930Button}</span>
          </a>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-[#D9D3C5] bg-[#FAF8F3] p-4">
          <div>
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-[#1B4332]" aria-hidden="true" />
              <h3 className="text-[20px] font-bold text-[#1A1F1C]">
                {strings.familyHeading}
              </h3>
            </div>

            {!isEditingFamily && familyContact ? (
              <div className="mt-2">
                <p className="text-[19px] font-bold text-[#1B4332]">
                  {familyContact.name}
                </p>
                <p className="text-[18px] text-[#434D47]">{familyContact.phone}</p>
              </div>
            ) : !isEditingFamily ? (
              <p className="mt-1.5 text-[17px] text-[#434D47]">{strings.familyEmpty}</p>
            ) : null}
          </div>

          {isEditingFamily ? (
            <form onSubmit={handleSave} className="mt-3 space-y-3">
              <div>
                <label className="block text-[16px] font-semibold text-[#1A1F1C]">
                  {strings.familyNameLabel}
                </label>
                <input
                  type="text"
                  required
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  className="mt-1 w-full min-h-[48px] rounded-lg border border-[#D9D3C5] bg-white px-3 text-[18px]"
                />
              </div>
              <div>
                <label className="block text-[16px] font-semibold text-[#1A1F1C]">
                  {strings.familyPhoneLabel}
                </label>
                <input
                  type="tel"
                  required
                  value={phoneInput}
                  onChange={(e) => setPhoneInput(e.target.value)}
                  className="mt-1 w-full min-h-[48px] rounded-lg border border-[#D9D3C5] bg-white px-3 text-[18px]"
                />
              </div>
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="min-h-[48px] flex-1 rounded-lg bg-[#1B4332] px-3 py-2 text-[17px] font-bold text-white hover:bg-[#143326]"
                >
                  {strings.familySaveButton}
                </button>
                <button
                  type="button"
                  onClick={() => setIsEditingFamily(false)}
                  className="min-h-[48px] rounded-lg border border-[#D9D3C5] bg-white px-3 py-2 text-[17px] font-semibold text-[#1A1F1C]"
                >
                  {strings.familyCancelButton}
                </button>
              </div>
            </form>
          ) : familyContact ? (
            <div className="mt-4 flex gap-2">
              <a
                href={`tel:${familyContact.phone.replace(/\s+/g, '')}`}
                className="inline-flex min-h-[52px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#1B4332] px-4 py-3 text-[19px] font-bold text-white transition-colors hover:bg-[#143326]"
              >
                <PhoneCall className="h-5 w-5" aria-hidden="true" />
                <span>
                  {strings.familyCallButton} {familyContact.name}
                </span>
              </a>
              <button
                type="button"
                onClick={handleOpenEdit}
                aria-label={strings.familyEditButton}
                className="inline-flex min-h-[52px] items-center justify-center rounded-xl border border-[#D9D3C5] bg-white px-3.5 text-[#1A1F1C] hover:bg-[#E8F0EC]"
              >
                <Edit3 className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={handleOpenEdit}
              className="mt-4 inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl border-2 border-[#1B4332] bg-white px-4 py-3 text-[19px] font-bold text-[#1B4332] transition-colors hover:bg-[#E8F0EC]"
            >
              <UserPlus className="h-5 w-5" aria-hidden="true" />
              <span>{strings.familyAddButton}</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
