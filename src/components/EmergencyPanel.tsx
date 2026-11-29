import { useState, type FormEvent } from 'react';
import { AlertOctagon, Phone, ShieldAlert, UserCheck, X } from 'lucide-react';
import type { UIStrings } from '../data/translations';
import type { FamilyContact } from '../types';

interface EmergencyPanelProps {
  ui: UIStrings['emergency'];
  familyContact: FamilyContact | null;
  onSaveFamilyContact: (contact: FamilyContact) => void;
  showUrgentFlow: boolean;
  onToggleUrgentFlow: (show: boolean) => void;
}

export function EmergencyPanel({
  ui,
  familyContact,
  onSaveFamilyContact,
  showUrgentFlow,
  onToggleUrgentFlow,
}: EmergencyPanelProps) {
  const [isEditing, setIsEditing] = useState(!familyContact);
  const [name, setName] = useState(familyContact?.name ?? '');
  const [phone, setPhone] = useState(familyContact?.phone ?? '');

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanPhone = phone.trim();
    if (!cleanName || !cleanPhone) return;
    onSaveFamilyContact({ name: cleanName, phone: cleanPhone });
    setIsEditing(false);
  };

  const sanitizedTel = (familyContact?.phone ?? '').replace(/[^\d+]/g, '');

  return (
    <section
      id="emergency-help"
      aria-labelledby="emergency-heading"
      className="space-y-5 rounded-2xl border border-[#d6cfc2] bg-white p-5 shadow-sm sm:p-7"
    >
      <div className="flex items-center gap-3">
        <div
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#fee2e2] text-[#991b1b]"
          aria-hidden="true"
        >
          <ShieldAlert className="h-6 w-6" />
        </div>
        <h2 id="emergency-heading" className="text-2xl font-bold text-[#1c1917]">
          {ui.heading}
        </h2>
      </div>

      {/* Already shared OTP / transferred money button */}
      <div>
        <button
          type="button"
          onClick={() => onToggleUrgentFlow(!showUrgentFlow)}
          aria-expanded={showUrgentFlow}
          className="flex min-h-[54px] w-full items-center justify-center gap-3 rounded-xl border-2 border-[#991b1b] bg-[#fef2f2] px-5 py-3 text-left text-xl font-bold text-[#991b1b] transition-colors hover:bg-[#fee2e2] focus:outline-none focus:ring-2 focus:ring-[#991b1b] focus:ring-offset-2"
        >
          <AlertOctagon className="h-6 w-6 shrink-0" aria-hidden="true" />
          <span>{ui.alreadySharedBtn}</span>
        </button>

        {showUrgentFlow && (
          <div
            role="alert"
            className="mt-4 rounded-xl border-2 border-[#991b1b] bg-[#fef2f2] p-5"
          >
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-xl font-bold text-[#7f1d1d]">{ui.alreadySharedTitle}</h3>
              <button
                type="button"
                onClick={() => onToggleUrgentFlow(false)}
                aria-label={ui.closeUrgent}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#fca5a5] bg-white text-[#7f1d1d] hover:bg-[#fee2e2]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <ol className="mt-3 list-decimal space-y-3 pl-6 text-xl font-medium text-[#1c1917]">
              {ui.alreadySharedSteps.map((step: string, idx: number) => (
                <li key={idx}>{step}</li>
              ))}
            </ol>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {/* 1930 Cybercrime Helpline Card */}
        <div className="flex flex-col justify-between rounded-xl border border-[#d6cfc2] bg-[#faf7f0] p-5">
          <div>
            <h3 className="text-xl font-bold text-[#1c1917]">{ui.helplineLabel}</h3>
            <p className="mt-2 text-lg text-[#44403c]">{ui.helplineDesc}</p>
          </div>
          <a
            href="tel:1930"
            className="mt-4 flex min-h-[54px] items-center justify-center gap-2 rounded-xl bg-[#991b1b] px-5 py-3 text-xl font-bold text-white transition-colors hover:bg-[#7f1d1d] focus:outline-none focus:ring-2 focus:ring-[#991b1b] focus:ring-offset-2"
          >
            <Phone className="h-6 w-6" aria-hidden="true" />
            <span>{ui.call1930}</span>
          </a>
        </div>

        {/* Family Contact Card */}
        <div className="flex flex-col justify-between rounded-xl border border-[#d6cfc2] bg-[#faf7f0] p-5">
          <div>
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xl font-bold text-[#1c1917]">{ui.familyHeading}</h3>
              {familyContact && !isEditing && (
                <button
                  type="button"
                  onClick={() => {
                    setName(familyContact.name);
                    setPhone(familyContact.phone);
                    setIsEditing(true);
                  }}
                  className="min-h-[44px] rounded-lg border border-[#d6cfc2] bg-white px-3 py-1 text-base font-semibold text-[#1b4d3e] hover:bg-[#f2ede2]"
                >
                  {ui.editContact}
                </button>
              )}
            </div>
            <p className="mt-1 text-lg text-[#44403c]">{ui.familyDesc}</p>
          </div>

          {familyContact && !isEditing ? (
            <div className="mt-4 space-y-3">
              <div className="flex items-center gap-2 rounded-lg border border-[#d6cfc2] bg-white px-4 py-2.5 text-lg font-semibold text-[#1c1917]">
                <UserCheck className="h-5 w-5 text-[#1b4d3e]" aria-hidden="true" />
                <span>
                  {familyContact.name} — {familyContact.phone}
                </span>
              </div>
              <a
                href={`tel:${sanitizedTel}`}
                className="flex min-h-[54px] items-center justify-center gap-2 rounded-xl bg-[#1b4d3e] px-5 py-3 text-xl font-bold text-white transition-colors hover:bg-[#143b2f] focus:outline-none focus:ring-2 focus:ring-[#1b4d3e] focus:ring-offset-2"
              >
                <Phone className="h-6 w-6" aria-hidden="true" />
                <span>
                  {familyContact.name} {ui.callFamily}
                </span>
              </a>
            </div>
          ) : (
            <form onSubmit={handleSave} className="mt-4 space-y-3">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={ui.familyNamePlaceholder}
                aria-label={ui.familyNamePlaceholder}
                required
                className="min-h-[48px] w-full rounded-lg border border-[#d6cfc2] bg-white px-3.5 py-2 text-lg text-[#1c1917] focus:border-[#1b4d3e] focus:outline-none focus:ring-2 focus:ring-[#1b4d3e]"
              />
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder={ui.familyPhonePlaceholder}
                aria-label={ui.familyPhonePlaceholder}
                required
                className="min-h-[48px] w-full rounded-lg border border-[#d6cfc2] bg-white px-3.5 py-2 text-lg text-[#1c1917] focus:border-[#1b4d3e] focus:outline-none focus:ring-2 focus:ring-[#1b4d3e]"
              />
              <button
                type="submit"
                className="min-h-[48px] w-full rounded-xl bg-[#1b4d3e] px-4 py-2.5 text-lg font-bold text-white transition-colors hover:bg-[#143b2f] focus:outline-none focus:ring-2 focus:ring-[#1b4d3e] focus:ring-offset-2"
              >
                {ui.saveContact}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
