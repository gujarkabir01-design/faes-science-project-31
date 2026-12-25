import { useEffect, useState } from 'react';
import {
  Check,
  Clock,
  Copy,
  Mail,
  MapPin,
  Pencil,
  Phone,
  RotateCcw,
  School,
  User,
} from 'lucide-react';

interface ContactDetails {
  schoolName: string;
  coordinator: string;
  email: string;
  phone: string;
  location: string;
  hours: string;
}

const STORAGE_KEY = 'faes_science_contact_details_v1';

const EMPTY_CONTACT: ContactDetails = {
  schoolName: '',
  coordinator: '',
  email: '',
  phone: '',
  location: '',
  hours: '',
};

function loadSavedContact(): ContactDetails {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_CONTACT;
    const parsed = JSON.parse(raw) as Partial<ContactDetails>;
    return {
      schoolName: typeof parsed.schoolName === 'string' ? parsed.schoolName : '',
      coordinator: typeof parsed.coordinator === 'string' ? parsed.coordinator : '',
      email: typeof parsed.email === 'string' ? parsed.email : '',
      phone: typeof parsed.phone === 'string' ? parsed.phone : '',
      location: typeof parsed.location === 'string' ? parsed.location : '',
      hours: typeof parsed.hours === 'string' ? parsed.hours : '',
    };
  } catch {
    return EMPTY_CONTACT;
  }
}

export function ContactSection() {
  const [details, setDetails] = useState<ContactDetails>(EMPTY_CONTACT);
  const [draft, setDraft] = useState<ContactDetails>(EMPTY_CONTACT);
  const [isEditing, setIsEditing] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const saved = loadSavedContact();
    setDetails(saved);
    setDraft(saved);
  }, []);

  const hasAnyValue = Object.values(details).some((val) => val.trim().length > 0);

  const handleStartEdit = () => {
    setDraft(details);
    setErrorMessage('');
    setStatusMessage('');
    setIsEditing(true);
  };

  const handleCancel = () => {
    setDraft(details);
    setErrorMessage('');
    setIsEditing(false);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    const trimmed: ContactDetails = {
      schoolName: draft.schoolName.trim(),
      coordinator: draft.coordinator.trim(),
      email: draft.email.trim(),
      phone: draft.phone.trim(),
      location: draft.location.trim(),
      hours: draft.hours.trim(),
    };

    if (trimmed.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed.email)) {
      setErrorMessage('Please enter a valid email address or leave the email field empty.');
      return;
    }

    if (trimmed.phone && !/^[+\d\s().-]{6,24}$/.test(trimmed.phone)) {
      setErrorMessage('Please enter a valid phone number or leave the phone field empty.');
      return;
    }

    setDetails(trimmed);
    setDraft(trimmed);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed));
      setStatusMessage('Contact details saved in this browser.');
    } catch {
      setStatusMessage('Contact details updated for this session.');
    }
    setIsEditing(false);
  };

  const handleReset = () => {
    setDetails(EMPTY_CONTACT);
    setDraft(EMPTY_CONTACT);
    setErrorMessage('');
    setIsEditing(false);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage access errors
    }
    setStatusMessage('All contact fields cleared.');
  };

  const handleCopy = async () => {
    const lines = [
      details.schoolName && `School / Institution: ${details.schoolName}`,
      details.coordinator && `Coordinator / Department: ${details.coordinator}`,
      details.email && `Email: ${details.email}`,
      details.phone && `Phone: ${details.phone}`,
      details.location && `Venue / Address: ${details.location}`,
      details.hours && `Exhibition Hours: ${details.hours}`,
    ].filter(Boolean);

    if (lines.length === 0) return;

    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setErrorMessage('Unable to copy automatically. Please select and copy the text.');
    }
  };

  const fields = [
    {
      key: 'schoolName' as const,
      label: 'School / Institution Name',
      value: details.schoolName,
      placeholder: 'Enter school or institution name',
      icon: School,
      type: 'text',
    },
    {
      key: 'coordinator' as const,
      label: 'Project Coordinator / Department',
      value: details.coordinator,
      placeholder: 'Enter coordinator or science department name',
      icon: User,
      type: 'text',
    },
    {
      key: 'email' as const,
      label: 'Email Address',
      value: details.email,
      placeholder: 'Enter official email address',
      icon: Mail,
      type: 'email',
    },
    {
      key: 'phone' as const,
      label: 'Phone Number',
      value: details.phone,
      placeholder: 'Enter official phone number',
      icon: Phone,
      type: 'tel',
    },
    {
      key: 'location' as const,
      label: 'Exhibition Venue / Address',
      value: details.location,
      placeholder: 'Enter room number, campus, or street address',
      icon: MapPin,
      type: 'text',
    },
    {
      key: 'hours' as const,
      label: 'Visiting / Exhibition Hours',
      value: details.hours,
      placeholder: 'Enter dates or visiting hours',
      icon: Clock,
      type: 'text',
    },
  ];

  return (
    <section
      id="contact-us"
      aria-labelledby="contact-us-title"
      className="border-t border-slate-200/80 bg-slate-50/70 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left explanation column */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-blue-700">Contact Us</p>
            <h2
              id="contact-us-title"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
            >
              Editable school and project contact details
            </h2>
            <p className="mt-4 max-w-prose text-[15px] leading-relaxed text-slate-600 sm:text-base">
              Add your school name, science department coordinator, official email,
              phone number, exhibition venue, and visiting hours below. No placeholder
              phone numbers or email addresses are invented or pre-filled.
            </p>
            <p className="mt-4 max-w-prose text-sm leading-relaxed text-slate-500">
              Updates are saved locally in this browser with no login required so your
              project team can customize the contact card anytime.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              {!isEditing ? (
                <>
                  <button
                    type="button"
                    onClick={handleStartEdit}
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                  >
                    <Pencil className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Edit Details</span>
                  </button>

                  {hasAnyValue && (
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:border-blue-300 hover:text-blue-700 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-emerald-700 shrink-0" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>Copy Details</span>
                        </>
                      )}
                    </button>
                  )}

                  {hasAnyValue && (
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex min-h-11 items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-200/70 hover:text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                    >
                      <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Reset</span>
                    </button>
                  )}
                </>
              ) : null}
            </div>

            {statusMessage && (
              <p
                role="status"
                className="mt-4 text-sm font-medium text-blue-700"
              >
                {statusMessage}
              </p>
            )}
            {errorMessage && (
              <p
                role="alert"
                className="mt-4 text-sm font-medium text-red-700"
              >
                {errorMessage}
              </p>
            )}
          </div>

          {/* Right display / edit card */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              {isEditing ? (
                <form onSubmit={handleSave} noValidate className="space-y-5">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                    <h3 className="font-display text-lg font-bold text-slate-900">
                      Update Contact Information
                    </h3>
                    <span className="text-xs text-slate-500">All fields optional</span>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    {fields.map((field) => (
                      <div key={field.key}>
                        <label
                          htmlFor={`contact-${field.key}`}
                          className="block text-sm font-medium text-slate-800"
                        >
                          {field.label}
                        </label>
                        <input
                          id={`contact-${field.key}`}
                          type={field.type}
                          value={draft[field.key]}
                          onChange={(e) =>
                            setDraft((prev) => ({
                              ...prev,
                              [field.key]: e.target.value,
                            }))
                          }
                          placeholder={field.placeholder}
                          className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                        />
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-100 pt-5">
                    <button
                      type="button"
                      onClick={handleCancel}
                      className="inline-flex min-h-10 items-center justify-center rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="inline-flex min-h-10 items-center justify-center rounded-lg bg-gradient-to-r from-blue-700 to-purple-700 px-5 py-2 text-sm font-semibold text-white transition-all hover:from-blue-800 hover:to-purple-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                    >
                      Save Details
                    </button>
                  </div>
                </form>
              ) : (
                <div className="grid gap-6 sm:grid-cols-2">
                  {fields.map((field) => {
                    const Icon = field.icon;
                    const value = field.value.trim();

                    return (
                      <div
                        key={field.key}
                        className="flex items-start gap-3.5 rounded-xl bg-slate-50/80 p-4"
                      >
                        <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-blue-700 border border-slate-200/80">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-medium text-slate-500">
                            {field.label}
                          </p>
                          {value ? (
                            field.key === 'email' ? (
                              <a
                                href={`mailto:${value}`}
                                className="mt-1 block break-words text-sm font-semibold text-blue-700 hover:underline"
                              >
                                {value}
                              </a>
                            ) : field.key === 'phone' ? (
                              <a
                                href={`tel:${value.replace(/\s+/g, '')}`}
                                className="mt-1 block break-words font-mono text-sm font-semibold tabular-nums text-blue-700 hover:underline"
                              >
                                {value}
                              </a>
                            ) : (
                              <p className="mt-1 break-words text-sm font-semibold text-slate-900">
                                {value}
                              </p>
                            )
                          ) : (
                            <p className="mt-1 text-sm text-slate-400">
                              Not added yet
                            </p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
