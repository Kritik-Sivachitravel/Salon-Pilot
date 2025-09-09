// src/components/BookingForm.tsx
import React, { useState, useEffect, useRef } from 'react';
import {
  Scissors,
  Grid,
  Calendar,
  Users,
  User
} from 'lucide-react';
import subServices from '../../subServices.json';

interface FormState {
  firstName:          string;
  lastName:           string;
  email:              string;
  phone:              string;
  services:           string[];
  categories:         Record<string,string>;
  selectedSubServices:Record<string,string>;
  date:               string;
  time:               string;
  stylist:            string;
  notes:              string;
}

interface BookingFormProps {
  initialService?: string;
  initialStylist?:  string;
}

const timeSlots = [
  '9:00 AM','9:30 AM','10:00 AM','10:30 AM',
  '11:00 AM','11:30 PM','12:00 PM','12:30 PM',
  '1:00 PM','1:30 PM','2:00 PM','2:30 PM',
  '3:00 PM','3:30 PM','4:00 PM','4:30 PM',
  '5:00 PM','5:30 PM'
];

const services = [
  { id: 'hair',   name: 'Hair'   },
  { id: 'skin',   name: 'Skin'   },
  { id: 'nails',  name: 'Nails'  },
  { id: 'makeup', name: 'Makeup' },
  { id: 'spa',    name: 'Spa'    }
];

interface Stylist {
  id:            string;
  name:          string;
  specialty:     string;
  categories:    string[];
  price:         Record<string,string>;
  availability:  Record<string,string[]>;
}

const stylists: Stylist[] = [
  {
    id: 'sophia',
    name: 'Sophia Richardson',
    specialty: 'Makeup Artist and Spa',
    categories: ['spa','makeup'],
    price:      { spa: '$75', makeup: '$95' },
    availability:{
      '2025-07-21': timeSlots,
      '2025-07-22': timeSlots
    }
  },
  {
    id: 'marcus',
    name: 'Marcus Chen',
    specialty: 'Hair Stylist and Color Services',
    categories: ['hair'],
    price:      { hair: '$65' },
    availability:{
      '2025-07-21': timeSlots,
      '2025-07-22': timeSlots
    }
  },
  {
    id: 'olivia',
    name: 'Olivia Bennett',
    specialty: 'Manicurist and Skincare Expert',
    categories: ['skin','nails'],
    price:      { skin: '$120', nails: '$110' },
    availability:{
      '2025-07-21': timeSlots,
      '2025-07-22': timeSlots
    }
  },
  {
    id: 'james',
    name: 'James Wilson',
    specialty: 'Hair Stylist',
    categories: ['hair'],
    price:      { hair: '$85' },
    availability:{
      '2025-07-21': timeSlots,
      '2025-07-22': timeSlots
    }
  },
  {
    id: 'robert',
    name: 'Robert Taylor',
    specialty: 'Hair Stylist and Other Treatments',
    categories: ['hair'],
    price:      { hair: '$75' },
    availability:{
      '2025-07-21': timeSlots,
      '2025-07-22': timeSlots
    }
  },
];

export const BookingForm: React.FC<BookingFormProps> = ({
  initialService,
  initialStylist
}) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [error,        setError]      = useState('');
  const [formData, setFormData]       = useState<FormState>({
    firstName:          '',
    lastName:           '',
    email:              '',
    phone:              '',
    services:           [],
    categories:         {},
    selectedSubServices:{},
    date:               '',
    time:               '',
    stylist:            '',
    notes:              ''
  });
  const [touched,     setTouched]     = useState<Record<string,boolean>>({});
  const [fieldErrors, setFieldErrors] = useState<Record<string,string>>({});
  const stylistRef = useRef<HTMLDivElement>(null);

  // date/time helpers
  const today      = new Date().toISOString().split('T')[0];
  const now        = new Date();
  const nowMinutes = now.getHours()*60 + now.getMinutes();
  const parseTime = (timeStr: string): number => {
    const [hPart, rest] = timeStr.split(':');
    const hour = parseInt(hPart,10);
    const [mPart, ampm] = rest.split(' ');
    const minute = parseInt(mPart,10);
    let h24 = hour % 12;
    if (ampm === 'PM') h24 += 12;
    return h24*60 + minute;
  };

  // inline validation
  const validateField = (name: string, value: string) => {
    let err = '';
    if (!value.trim()) {
      err = 'This field is required.';
    } else {
      if ((name==='firstName'||name==='lastName') && !/^[A-Za-z]+$/.test(value)) {
        err = 'Name can only contain letters.';
      }
      if (name==='email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        err = 'Invalid email address.';
      }
      if (name==='phone' && !/^\d+$/.test(value)) {
        err = 'Invalid phone number.';
      }
    }
    setFieldErrors(fe=>{
      const copy = { ...fe };
      if (err) copy[name] = err;
      else delete copy[name];
      return copy;
    });
  };
  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setTouched(t=>({ ...t, [name]: true }));
    validateField(name, value);
  };

  // preload props
  useEffect(() => {
    if (initialService) {
      setFormData(fd=>({ ...fd, services:[initialService] }));
    }
    if (initialStylist) {
      setFormData(fd=>({ ...fd, stylist: initialStylist }));
    }
    if (initialService && initialStylist) {
      setCurrentStep(3);
    }
  }, [initialService, initialStylist]);

  const clearError = () => setError('');

  // STEP 1 handler
  const handleServiceChange = (e:React.ChangeEvent<HTMLInputElement>) => {
    clearError();
    const { value, checked } = e.target;
    setFormData(fd=>({
      ...fd,
      services: checked
        ? [...fd.services, value]
        : fd.services.filter(s=>s!==value)
    }));
  };

  // STEP 2 handlers
  const handleCategoryChange = (svcId:string, cat:string) => {
    clearError();
    setFormData(fd=>({
      ...fd,
      categories:          { ...fd.categories, [svcId]: cat },
      selectedSubServices: { ...fd.selectedSubServices, [svcId]: '' }
    }));
  };
  const handleSubServiceSelect = (svcId:string, subName:string) => {
    clearError();
    setFormData(fd=>({
      ...fd,
      selectedSubServices:{ ...fd.selectedSubServices, [svcId]: subName }
    }));
  };

  // STEP 3 handler
  const handleChange = (e:React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement>)=>{
    clearError();
    const { name, value } = e.target as HTMLInputElement;
    setFormData(fd=>({ ...fd, [name]: value }));
  };

  const next = ()=>setCurrentStep(s=>s+1);
  const back = ()=>setCurrentStep(s=>s-1);

  // STEP 1–3 validators
  const validateStep1 = ()=>{
    if (!formData.services.length) setError('Please pick at least one service.');
    else { clearError(); next(); }
  };
  const validateStep2 = ()=>{
    const missing = formData.services.some(svc=>!formData.selectedSubServices[svc]);
    if (missing) setError('Please choose a sub‑service for each.');
    else { clearError(); next(); }
  };
  const validateStep3 = ()=>{
    if (!formData.date||!formData.time) setError('Please choose both date and time.');
    else { clearError(); next(); }
  };

  // STEP 4 validator + ring animation restored
  const validateStep4 = ()=>{
    if (!formData.stylist) {
      setError('Please select a stylist or “Any stylist.”');
      return;
    }
    if (formData.stylist !== 'any') {
      const chosen = stylists.find(st=>st.id===formData.stylist)!;
      const matches = formData.services.filter(svc=>chosen.categories.includes(svc));
      if (!matches.length) {
        const ok = window.confirm(
          `${chosen.name} does not specialize in your chosen services. Continue anyway?`
        );
        if (!ok) return;
      }
    }
    clearError();
    next();
  };

  // STEP 5 validator
  const validateStep5 = ()=>{
    ['firstName','lastName','email','phone'].forEach(key=>{
      validateField(key,(formData as any)[key]);
      setTouched(t=>({ ...t, [key]:true }));
    });
    if (!Object.keys(fieldErrors).length) {
      clearError();
      doSubmit();
    } else {
      setError('Please fix the errors before booking.');
    }
  };

  const doSubmit = ()=>{
    console.log('Booking data:',formData);
    // TODO → send to your booking API
  };
  const handleSubmit = (e:React.FormEvent)=>{
    e.preventDefault();
    doSubmit();
  };

  // which stylists are free now
  const availableIds = new Set<string>();
  stylists.forEach(st=>{
    const slots = st.availability[formData.date]||[];
    if (slots.includes(formData.time)) availableIds.add(st.id);
  });

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-soft overflow-hidden">
      {/* Progress Bar */}
      <div className="bg-primary-50 p-4">
        <div className="flex items-center max-w-2xl mx-auto text-gray-400">
          {[
            [<Scissors key="s"/>, 'Service'],
            [<Grid     key="g"/>, 'Category'],
            [<Calendar key="c"/>, 'Date & Time'],
            [<Users    key="u"/>, 'Stylist'],
            [<User     key="d"/>, 'Details'],
          ].map(([Icon,label],i)=>{
            const step = i+1;
            return (
              <React.Fragment key={i}>
                <div className={`flex items-center ${currentStep>=step?'text-primary-600':''}`}>
                  {Icon} <span className="ml-2">{label}</span>
                </div>
                {step<5 && (
                  <div className={`h-1 flex-1 mx-2 ${
                    currentStep>step ? 'bg-primary-600' : 'bg-gray-200'
                  }`}/>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-6">
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded">
            {error}
          </div>
        )}

        {/* STEP 1 */}
        {currentStep===1 && (
          <div className="space-y-4">
            <h2 className="text-2xl font-medium">Select Service(s)</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {services.map(s=>(
                <label key={s.id}
                  className={`p-4 border rounded-lg cursor-pointer transition-all ${
                    formData.services.includes(s.id)
                      ? 'border-primary-600 bg-primary-50'
                      : 'border-gray-200 hover:border-primary-300'
                  }`}>
                  <input
                    type="checkbox"
                    value={s.id}
                    checked={formData.services.includes(s.id)}
                    onChange={handleServiceChange}
                    className="sr-only"
                  />
                  <span className="font-medium">{s.name}</span>
                </label>
              ))}
            </div>
            <div className="flex justify-end">
              <button type="button" onClick={validateStep1} className="btn btn-primary">
                Next
              </button>
            </div>
          </div>
        )}

        {/* STEP 2 */}
        {currentStep===2 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-medium">Pick Sub‑Service for Each</h2>
            {formData.services.map(svcId=>{
              const svc       = services.find(s=>s.id===svcId)!;
              const cats      = (subServices as any)[svcId]||{};
              const chosenCat = formData.categories[svcId];
              const chosenSub = formData.selectedSubServices[svcId];
              return (
                <div key={svcId} className="space-y-3">
                  <h3 className="font-medium">{svc.name}</h3>
                  {!chosenCat && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {Object.keys(cats).map(catName=>(
                        <button
                          key={catName}
                          onClick={()=>handleCategoryChange(svcId,catName)}
                          className="p-3 border rounded-lg hover:border-primary-300 transition"
                        >
                          {catName}
                        </button>
                      ))}
                    </div>
                  )}
                  {chosenCat && !chosenSub && (
                    <div className="space-y-2">
                      <button
                        onClick={()=>handleCategoryChange(svcId,'')}
                        className="text-sm text-primary-600 hover:underline"
                      >
                        ← Change Category
                      </button>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {cats[chosenCat].map((item:any)=>(
                          <button
                            key={item.name}
                            onClick={()=>handleSubServiceSelect(svcId,item.name)}
                            className={`p-4 border rounded-lg flex justify-between items-center transition-all ${
                              chosenSub===item.name
                                ? 'border-primary-600 bg-primary-50'
                                : 'border-gray-200 hover:border-primary-300'
                            }`}
                          >
                            <div>
                              <p className="font-medium">{item.name}</p>
                              <p className="text-sm text-gray-500">{item.duration}</p>
                            </div>
                            <p className="text-xl font-bold text-primary-600">{item.price}</p>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                  {chosenCat && chosenSub && (
                    <div className="flex items-center justify-between p-4 border rounded-lg bg-primary-50">
                      <div>
                        <p className="font-medium">{chosenSub}</p>
                        <p className="text-sm text-gray-500">
                          {cats[chosenCat].find((i:any)=>i.name===chosenSub)?.duration}
                        </p>
                      </div>
                      <p className="text-xl font-bold text-primary-600">
                        {cats[chosenCat].find((i:any)=>i.name===chosenSub)?.price}
                      </p>
                      <button
                        onClick={()=>handleSubServiceSelect(svcId,'')}
                        className="text-primary-600 hover:underline ml-4"
                      >
                        Change
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
            <div className="flex justify-between">
              <button type="button" onClick={back} className="btn btn-secondary">
                Back
              </button>
              <button type="button" onClick={validateStep2} className="btn btn-primary">
                Next
              </button>
            </div>
          </div>
        )}

        {/* STEP 3 */}
        {currentStep===3 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-medium">Select Date &amp; Time</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block mb-2">Preferred Date</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  min={today}
                  className="w-full px-4 py-2 border rounded-lg"
                />
              </div>
              <div>
                <label className="block mb-2">Preferred Time</label>
                <div className="grid grid-cols-3 gap-2">
                  {timeSlots.map(t=>{
                    const disabled = formData.date===today && parseTime(t)<nowMinutes;
                    return (
                      <label
                        key={t}
                        className={`px-3 py-2 border rounded-lg text-center cursor-pointer transition-all ${
                          disabled
                            ? 'opacity-50 cursor-not-allowed'
                            : 'hover:border-primary-300'
                        } ${
                          formData.time===t
                            ? 'border-primary-600 bg-primary-50'
                            : 'border-gray-200'
                        }`}
                      >
                        <input
                          type="radio"
                          name="time"
                          value={t}
                          checked={formData.time===t}
                          onChange={handleChange}
                          disabled={disabled}
                          className="sr-only"
                        />
                        {t}
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>
            <div className="flex justify-between">
              <button type="button" onClick={back} className="btn btn-secondary">
                Back
              </button>
              <button type="button" onClick={validateStep3} className="btn btn-primary">
                Next
              </button>
            </div>
          </div>
        )}

        {/* STEP 4 */}
        {currentStep===4 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-medium">Choose Your Stylist</h2>
            <div ref={stylistRef} className="grid grid-cols-1 md:grid-cols-2 gap-4">

              {/* Any stylist */}
              <label className={`p-4 border rounded-lg flex justify-between items-center cursor-pointer transition-all ${
                formData.stylist==='any'
                  ? 'border-primary-600 bg-primary-50'
                  : 'border-gray-200 hover:border-primary-300'
              }`}>
                <input
                  type="radio"
                  name="stylist"
                  value="any"
                  checked={formData.stylist==='any'}
                  onChange={handleChange}
                  className="sr-only"
                />
                <p className="font-medium">I don't have a preference / Any stylist</p>
                <div className="flex flex-col items-end">
                  <span className="text-xl font-bold">Total: N/A</span>
                </div>
              </label>

              {stylists.map(st=>{
                const isAvailable = availableIds.has(st.id);
                // what you chose they cover
                const matches = formData.services.filter(svc=>st.categories.includes(svc));
                // breakdown lines
                const entries = matches.map(c=>
                  `${services.find(s=>s.id===c)!.name}: ${st.price[c]}`
                );
                // total
                const total = matches.reduce((sum,c)=>
                  sum + parseInt(st.price[c].slice(1),10)
                ,0);
                // specialist?
                const isSpecialist = matches.length > 0;

                return (
                  <label key={st.id}
                    className={`p-4 border rounded-lg flex justify-between items-center cursor-pointer transition-all
                      ${formData.stylist===st.id
                        ? 'border-primary-600 bg-primary-50'
                        : 'border-gray-200 hover:border-primary-300'}
                      ${!isAvailable
                        ? 'opacity-50 cursor-not-allowed'
                        : ''}
                      ${isSpecialist && isAvailable
                        ? 'ring-2 ring-primary-500 animate-pulse'
                        : ''}
                    `}
                    aria-disabled={!isAvailable}
                  >
                    <input
                      type="radio"
                      name="stylist"
                      value={st.id}
                      checked={formData.stylist===st.id}
                      onChange={handleChange}
                      disabled={!isAvailable}
                      className="sr-only"
                    />
                    <div>
                      <p className="font-medium">{st.name}</p>
                      <p className="text-sm text-gray-500">{st.specialty}</p>
                    </div>
                    <div className="flex flex-col items-end">
                      {entries.map((e,i)=>(
                        <span key={i} className="text-sm text-gray-600">{e}</span>
                      ))}
                      <span className="text-xl font-bold">{`Total: $${total}`}</span>
                    </div>
                  </label>
                );
              })}
            </div>

            <div className="flex justify-between">
              <button type="button" onClick={back} className="btn btn-secondary">
                Back
              </button>
              <button type="button" onClick={validateStep4} className="btn btn-primary">
                Next
              </button>
            </div>
          </div>
        )}

        {/* STEP 5 */}
        {currentStep===5 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-medium">Your Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {['firstName','lastName','email','phone'].map(field=>{
                const labels: Record<string,string> = {
                  firstName: 'First Name',
                  lastName:  'Last Name',
                  email:     'Email Address',
                  phone:     'Phone Number'
                };
                const phs: Record<string,string> = {
                  firstName: 'John',
                  lastName:  'Doe',
                  email:     'example@domain.com',
                  phone:     '1234567890'
                };
                const types: Record<string,string> = {
                  firstName: 'text',
                  lastName:  'text',
                  email:     'email',
                  phone:     'tel'
                };
                return (
                  <div key={field}>
                    <label className="block mb-2">
                      {labels[field]} <span className="text-red-500">*</span>
                    </label>
                    <input
                      type={types[field]}
                      name={field}
                      value={(formData as any)[field]}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder={phs[field]}
                      aria-invalid={!!fieldErrors[field]}
                      className={`w-full px-4 py-2 border rounded-lg ${
                        touched[field] && fieldErrors[field] ? 'border-red-500' : ''
                      }`}
                    />
                    {touched[field] && fieldErrors[field] && (
                      <p className="text-red-500 text-sm mt-1">
                        {fieldErrors[field]}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            <div>
              <label className="block mb-2">
                Special Requests or Notes <span className="text-gray-500">(optional)</span>
              </label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                rows={4}
                placeholder="Any special requests?"
                className="w-full px-4 py-2 border rounded-lg"
              />
            </div>

            <div className="flex justify-between">
              <button type="button" onClick={back} className="btn btn-secondary">
                Back
              </button>
              <button
                type="button"
                onClick={validateStep5}
                className="btn btn-primary"
                disabled={!!Object.keys(fieldErrors).length}
              >
                Book Appointment
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
};



