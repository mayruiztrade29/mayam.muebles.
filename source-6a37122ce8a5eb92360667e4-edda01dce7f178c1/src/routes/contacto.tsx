import { useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/contacto')({
  component: ContactoPage,
  head: () => ({
    meta: [
      { title: "Contacto Empresarial — May'am Muebles" },
      {
        name: 'description',
        content:
          'Diseño y fabricación de muebles a medida para empresas, constructoras y proyectos comerciales en Colombia. Solicita tu cotización.',
      },
    ],
  }),
})

type FormState = 'idle' | 'sending' | 'success' | 'error'

const projectTypes = [
  'Apartamentos / Conjuntos residenciales',
  'Oficinas / Espacios corporativos',
  'Hoteles / Hostales',
  'Restaurantes / Cafeterías',
  'Centros comerciales / Locales',
  'Consultorios / Clínicas',
  'Otro',
]

function ContactoPage() {
  const [formState, setFormState] = useState<FormState>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setFormState('sending')
    setErrorMsg('')

    try {
      const formData = new FormData(e.currentTarget)
      const response = await fetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(formData as unknown as Record<string, string>).toString(),
      })

      if (response.ok) {
        setFormState('success')
      } else {
        throw new Error(`HTTP ${response.status}`)
      }
    } catch {
      setFormState('error')
      setErrorMsg('Hubo un problema al enviar el formulario. Intenta de nuevo o escríbenos por WhatsApp.')
    }
  }

  return (
    <div className="min-h-screen bg-mayam-cream">
      {/* Hero header */}
      <div className="bg-mayam-azul text-mayam-areia relative overflow-hidden py-24 md:py-32">
        {/* Animated background logo */}
        <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
          <img
            src="/logo-secundario-areia.png"
            alt=""
            aria-hidden="true"
            className="absolute right-0 top-0 h-96 w-auto object-contain opacity-[0.08] translate-x-20"
          />
          <img
            src="/logo-secundario-areia.png"
            alt=""
            aria-hidden="true"
            className="absolute left-0 bottom-0 h-80 w-auto object-contain opacity-[0.05] -translate-x-32"
          />
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
          <p className="text-mayam-areia/50 text-xs tracking-[0.35em] uppercase mb-3 font-body">
            Proyectos Comerciales
          </p>
          <h1 className="font-display text-4xl md:text-5xl font-bold leading-tight mb-4">
            Fabricamos los muebles<br />
            <span className="text-mayam-areia">de tu proyecto</span>
          </h1>
          <p className="text-mayam-areia/70 text-lg font-body font-light max-w-xl leading-relaxed">
            Empresas, constructoras, hoteles, restaurantes y más. Diseñamos y fabricamos muebles
            a medida para proyectos de cualquier escala en Colombia.
          </p>

          <div className="flex flex-wrap gap-6 mt-8">
            {[
              { icon: '🏗️', label: 'Proyectos a medida' },
              { icon: '📐', label: 'Diseño personalizado' },
              { icon: '🚚', label: 'Entrega e instalación' },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-2 text-mayam-areia/60 text-sm font-body">
                <span className="text-lg">{item.icon}</span>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Left: info */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h2 className="font-display text-xl font-bold text-mayam-azul mb-3">
                ¿Cómo funciona?
              </h2>
              <ol className="space-y-5">
                {[
                  { n: '01', icon: '📋', title: 'Envía tu solicitud', text: 'Completa el formulario con los detalles de tu proyecto.' },
                  { n: '02', icon: '📞', title: 'Te contactamos', text: 'En 24 horas un asesor se comunica contigo para discutir el alcance.' },
                  { n: '03', icon: '🎨', title: 'Propuesta personalizada', text: 'Recibes diseños, materiales y cotización a medida.' },
                  { n: '04', icon: '🚀', title: 'Fabricación y entrega', text: 'Producimos e instalamos en tu proyecto con calidad garantizada.' },
                ].map((step, idx) => (
                  <li key={step.n} className="flex gap-4 relative group">
                    {/* Connector line between steps */}
                    {idx < 3 && (
                      <div className="absolute left-5 top-12 w-0.5 h-8 bg-gradient-to-b from-mayam-azul/30 to-transparent" />
                    )}
                    
                    {/* Step number circle with icon */}
                    <div className="relative shrink-0">
                      <div className="w-10 h-10 rounded-full bg-mayam-azul text-mayam-areia flex items-center justify-center font-display font-bold text-sm relative z-10 shadow-sm group-hover:shadow-md group-hover:scale-110 transition-all">
                        {step.icon}
                      </div>
                    </div>
                    
                    <div className="pt-1 flex-1">
                      <p className="font-display font-bold text-mayam-azul text-sm">{step.title}</p>
                      <p className="text-mayam-azul/60 text-sm font-body leading-relaxed">{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* Contact card */}
            <div className="bg-mayam-azul text-mayam-areia rounded-2xl p-8 relative overflow-hidden shadow-lg border border-mayam-areia/10">
              {/* Logo decoration background */}
              <div className="absolute bottom-0 right-0 w-48 h-48 opacity-10 pointer-events-none">
                <img src="/logo-secundario-areia.png" alt="" className="w-full h-full object-contain" />
              </div>
              
              {/* Accent lines */}
              <div className="absolute top-0 left-0 w-1 h-16 bg-gradient-to-b from-mayam-areia to-transparent"></div>
              <div className="absolute bottom-0 right-0 w-16 h-1 bg-gradient-to-l from-mayam-areia to-transparent"></div>

              <h3 className="font-display font-bold mb-2 text-lg relative z-10">☎️ Contacto Directo</h3>
              <p className="text-mayam-areia/60 text-xs tracking-widest uppercase mb-6 relative z-10 font-semibold">Disponibles de Lun–Sáb: 9:00 am – 7:00 pm</p>
              
              <div className="space-y-4 text-sm relative z-10">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">📍</span>
                  <div>
                    <p className="text-mayam-areia/60 text-xs uppercase tracking-wide">Ubicación</p>
                    <p className="font-semibold">Bucaramanga, Santander, Colombia</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <span className="text-2xl">📞</span>
                  <div>
                    <p className="text-mayam-areia/60 text-xs uppercase tracking-wide">Teléfono</p>
                    <a href="tel:+573132777734" className="font-semibold hover:text-mayam-areia-light transition-colors">
                      +57 313 277 7734
                    </a>
                  </div>
                </div>

                <a
                  href="https://wa.me/573132777734"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 mt-6 px-5 py-3 bg-[#25D366] hover:bg-[#1ebe5a] text-white rounded-xl transition-all font-bold text-sm w-full justify-center"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>\n                  Escribirnos por WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Right: form */}
          <div className="lg:col-span-3">
            {formState === 'success' ? (
              <div className="bg-white rounded-2xl shadow-sm p-10 text-center">
                <div className="text-5xl mb-4">✅</div>
                <h2 className="font-display text-2xl font-bold text-mayam-azul mb-3">
                  ¡Solicitud recibida!
                </h2>
                <p className="text-mayam-azul/60 font-body leading-relaxed mb-6">
                  Gracias por contactarnos. Un asesor de May'am Muebles se comunicará contigo
                  en menos de 24 horas para discutir tu proyecto.
                </p>
                <a
                  href="https://wa.me/573132777734"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#25D366] text-white font-bold rounded-xl hover:bg-[#1ebe5a] transition-colors text-sm"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  También puedes escribirnos por WhatsApp
                </a>
              </div>
            ) : (
              <div className="bg-white rounded-2xl shadow-lg p-8 border border-mayam-areia/5 relative overflow-hidden">
                {/* Decorative accent */}
                <div className="absolute top-0 left-0 w-1 h-12 bg-gradient-to-b from-mayam-azul to-transparent"></div>
                <div className="absolute top-0 right-0 w-12 h-1 bg-gradient-to-l from-mayam-azul to-transparent"></div>

                <h2 className="font-display text-xl font-bold text-mayam-azul mb-1">
                  Solicitud de cotización
                </h2>
                <p className="text-mayam-azul/50 text-sm font-body mb-7">
                  Completa el formulario y te respondemos en menos de 24 horas.
                </p>

                <form
                  name="cotizacion-empresarial"
                  method="POST"
                  data-netlify="true"
                  netlify-honeypot="bot-field"
                  onSubmit={handleSubmit}
                  className="space-y-5"
                >
                  <input type="hidden" name="form-name" value="cotizacion-empresarial" />
                  <input type="hidden" name="_to" value="mayam.muebles@gmail.com" />
                  <input type="hidden" name="_subject" value="Nueva Solicitud de Cotización - May'am Muebles" />
                  <input type="hidden" name="_replyto" value="mayam.muebles@gmail.com" />
                  
                  <p className="hidden">
                    <label>No llenar: <input name="bot-field" /></label>
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-semibold text-mayam-azul/70 uppercase tracking-wide mb-1.5 font-body">
                        Empresa / Organización *
                      </label>
                      <input
                        type="text"
                        name="empresa"
                        required
                        placeholder="Constructora Ejemplo S.A.S."
                        className="w-full px-4 py-3 rounded-xl border border-mayam-azul/20 bg-mayam-cream/50 text-mayam-azul placeholder-mayam-azul/30 focus:outline-none focus:border-mayam-azul/40 focus:bg-white focus:ring-2 focus:ring-mayam-azul/10 transition-all text-sm font-body"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-mayam-azul/70 uppercase tracking-wide mb-1.5 font-body">
                        Nombre de contacto *
                      </label>
                      <input
                        type="text"
                        name="nombre"
                        required
                        placeholder="Carlos Martínez"
                        className="w-full px-4 py-3 rounded-xl border border-mayam-azul/20 bg-mayam-cream/50 text-mayam-azul placeholder-mayam-azul/30 focus:outline-none focus:border-mayam-azul/40 focus:bg-white focus:ring-2 focus:ring-mayam-azul/10 transition-all text-sm font-body"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-semibold text-mayam-azul/70 uppercase tracking-wide mb-1.5 font-body">
                        Correo electrónico *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        placeholder="contacto@empresa.com"
                        className="w-full px-4 py-3 rounded-xl border border-mayam-azul/20 bg-mayam-cream/50 text-mayam-azul placeholder-mayam-azul/30 focus:outline-none focus:border-mayam-azul/40 focus:bg-white focus:ring-2 focus:ring-mayam-azul/10 transition-all text-sm font-body"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-mayam-azul/70 uppercase tracking-wide mb-1.5 font-body">
                        Teléfono / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        name="telefono"
                        required
                        placeholder="+57 300 000 0000"
                        className="w-full px-4 py-3 rounded-xl border border-mayam-azul/20 bg-mayam-cream/50 text-mayam-azul placeholder-mayam-azul/30 focus:outline-none focus:border-mayam-azul/40 focus:bg-white focus:ring-2 focus:ring-mayam-azul/10 transition-all text-sm font-body"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-mayam-azul/70 uppercase tracking-wide mb-1.5 font-body">
                      Tipo de proyecto *
                    </label>
                    <select
                      name="tipo_proyecto"
                      required
                      defaultValue=""
                      className="w-full px-4 py-3 rounded-xl border border-mayam-azul/20 bg-mayam-cream/50 text-mayam-azul focus:outline-none focus:border-mayam-azul/40 focus:bg-white focus:ring-2 focus:ring-mayam-azul/10 transition-all text-sm font-body appearance-none"
                    >
                      <option value="" disabled>Selecciona el tipo de proyecto</option>
                      {projectTypes.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-mayam-azul/70 uppercase tracking-wide mb-1.5 font-body">
                      Descripción del proyecto *
                    </label>
                    <textarea
                      name="descripcion"
                      required
                      rows={5}
                      placeholder="Cuéntanos sobre tu proyecto: número de unidades, tipos de muebles que necesitas, fechas estimadas, ubicación, etc."
                      className="w-full px-4 py-3 rounded-xl border border-mayam-azul/20 bg-mayam-cream/50 text-mayam-azul placeholder-mayam-azul/30 focus:outline-none focus:border-mayam-azul/40 focus:bg-white focus:ring-2 focus:ring-mayam-azul/10 transition-all text-sm font-body resize-none leading-relaxed"
                    />
                  </div>

                  {formState === 'error' && (
                    <p className="text-mayam-tierra text-sm font-body bg-mayam-tierra/10 rounded-xl px-4 py-3">
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={formState === 'sending'}
                    className="w-full py-4 bg-mayam-azul text-mayam-areia font-bold rounded-xl hover:bg-mayam-azul-light disabled:opacity-60 transition-all text-sm uppercase tracking-widest font-body"
                  >
                    {formState === 'sending' ? 'Enviando…' : 'Solicitar cotización'}
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Closing section */}
      <div className="bg-mayam-azul text-mayam-areia py-20 relative overflow-hidden">
        {/* Background decorations */}
        <div className="absolute left-0 bottom-0 w-64 h-64 opacity-[0.05] pointer-events-none -translate-x-20 translate-y-32">
          <img src="/logo-secundario-areia.png" alt="" className="w-full h-full object-contain" />
        </div>
        <div className="absolute right-0 top-0 w-80 h-80 opacity-[0.03] pointer-events-none translate-x-40 -translate-y-20">
          <img src="/logo-secundario-areia.png" alt="" className="w-full h-full object-contain" />
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10">
          <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 leading-tight">
            ¿Tienes dudas sobre tu proyecto?
          </h2>
          <p className="text-mayam-areia/70 text-lg font-body mb-8 leading-relaxed max-w-2xl mx-auto">
            Nuestro equipo de expertos está listo para ayudarte a convertir tu visión en realidad. Contacta con nosotros y comencemos tu proyecto juntos.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+573132777734"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-mayam-areia text-mayam-azul font-bold rounded-lg hover:bg-mayam-areia-light transition-all text-sm uppercase tracking-wide"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 00.948.684l2.298 9.16a1 1 0 00.502.659l2.298 1.148a1 1 0 001.097-.55l3.355-8.388a1 1 0 00-.5-1.239l-2.477-1.238a1 1 0 00-1.097.55L9.536 9m-4.431 7.312h.956a1 1 0 00.956-.684l1.874-5.622" />
              </svg>
              Llamar ahora
            </a>
            <a
              href="https://wa.me/573132777734"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 border border-mayam-areia/40 text-mayam-areia font-semibold rounded-lg hover:border-mayam-areia hover:bg-white/5 transition-all text-sm uppercase tracking-wide"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
