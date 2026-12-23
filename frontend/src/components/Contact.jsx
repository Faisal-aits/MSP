import { useState } from 'react'
import { useForm } from 'react-hook-form'
import axios from 'axios'
import { Loader2, Send } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

const F = ({ label, err, errText, children }) => (
  <label className="block text-sm">
    <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#555555]">{label}</span>
    {children}
    {err && <span className="mt-1 block text-xs text-red-700">{errText || 'Required'}</span>}
  </label>
)

const inp = 'w-full border border-[#E2E2E2] bg-[#FFFFFF] px-3 py-2.5 text-sm text-[#000000] outline-none transition-colors focus:border-[#9A7A3F]'

export default function Contact() {
  const { t } = useLanguage()
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm()
  const [status, setStatus] = useState('')

  const submit = async d => {
    const fd = new FormData()
    Object.entries(d).forEach(([k, v]) => k !== 'file' && fd.append(k, v))
    if (d.file?.[0]) fd.append('file', d.file[0])
    try {
      await axios.post('/api/contact', fd)
      setStatus('sent')
      reset()
    } catch {
      setStatus('error')
    }
  }

  return (
    <form onSubmit={handleSubmit(submit)} className="border border-[#E2E2E2] bg-[#F2F2F2] p-6 text-[#555555] md:p-8" noValidate>
      <h2 className="mb-6 text-2xl font-light text-[#000000]">{t('formTitle')}</h2>
      <div className="grid gap-5 sm:grid-cols-2">
        <F label={t('fullName')} err={errors.name} errText={t('requiredErr')}>
          <input className={inp} {...register('name', { required: true })} />
        </F>
        <F label={t('companyField')} err={errors.company} errText={t('requiredErr')}>
          <input className={inp} {...register('company', { required: true })} />
        </F>
        <F label={t('emailField')} err={errors.email} errText={t('requiredErr')}>
          <input type="email" className={inp} {...register('email', { required: true })} />
        </F>
        <F label={t('phoneField')} err={errors.phone} errText={t('requiredErr')}>
          <input className={inp} {...register('phone', { required: true })} />
        </F>
        <F label={t('projectType')}>
          <select className={inp} {...register('projectType')}>
            <option value="">{t('selectDefault')}</option>
            <option value="Hospitality">{t('optHospitality')}</option>
            <option value="Luxury Residential">{t('optResidential')}</option>
            <option value="Commercial">{t('optCommercial')}</option>
            <option value="Giga-Project / Development">{t('optGiga')}</option>
          </select>
        </F>
        <F label={t('projectLocation')}>
          <input className={inp} {...register('location')} />
        </F>
        <F label={t('roleField')}>
          <select className={inp} {...register('role')}>
            <option value="">{t('selectDefault')}</option>
            <option value="Developer / Owner">{t('optRoleDev')}</option>
            <option value="Contractor">{t('optRoleContractor')}</option>
            <option value="Architect / Designer">{t('optRoleArchitect')}</option>
            <option value="Lighting consultant">{t('optRoleConsultant')}</option>
            <option value="Hospitality group">{t('optRoleHospitality')}</option>
            <option value="Government entity">{t('optRoleGov')}</option>
          </select>
        </F>
        <F label={t('serviceNeeded')}>
          <select className={inp} {...register('service')}>
            <option value="">{t('selectDefault')}</option>
            <option value="Supply">{t('optServiceSupply')}</option>
            <option value="Supply & installation">{t('optServiceSupplyInstall')}</option>
            <option value="Design & consultation">{t('optServiceDesign')}</option>
            <option value="Technical support">{t('optServiceTechnical')}</option>
          </select>
        </F>
      </div>
      <div className="mt-5">
        <F label={t('messageField')} err={errors.message} errText={t('requiredErr')}>
          <textarea rows={5} className={inp} {...register('message', { required: true })} />
        </F>
      </div>
      <div className="mt-5">
        <F label={t('attachFile')}>
          <input type="file" className={inp} {...register('file')} />
        </F>
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button disabled={isSubmitting} className="btn btn-dark">
          {isSubmitting ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
          {isSubmitting ? t('btnSending') : t('btnSubmit')}
        </button>
        <span className="text-xs text-[#555555]">{t('enquiriesNote')}</span>
      </div>
      {status === 'sent' && <p role="status" className="mt-4 text-sm text-green-800">{t('formSentSuccess')}</p>}
      {status === 'error' && <p role="alert" className="mt-4 text-sm text-red-700">{t('formSentError')}</p>}
    </form>
  )
}
