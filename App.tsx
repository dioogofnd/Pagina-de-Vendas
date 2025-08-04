import React, { useState } from 'react';

// --- SVG Icons ---
const CheckCircleIcon = ({ className = "w-7 h-7 text-emerald-600 mr-3 flex-shrink-0" }) => (
    <svg className={className} fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path></svg>
);
const XCircleIcon = ({ className = "w-7 h-7 text-gray-400 mr-3 mt-1 flex-shrink-0" }) => (
    <svg className={className} fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd"></path></svg>
);
const StarIcon = () => (
    <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
);
const PlusIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>;
const MinusIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12h-15" /></svg>;
const GuaranteeSealIcon = () => (
    <svg className="w-28 h-28 md:w-32 md:h-32 mb-6 md:mb-0 md:mr-8 flex-shrink-0" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <defs><filter id="shadow" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur in="SourceAlpha" stdDeviation="3"/><feOffset dx="2" dy="2" result="offsetblur"/><feFlood floodColor="rgba(0,0,0,0.3)"/><feComposite in2="offsetblur" operator="in"/><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
        <g filter="url(#shadow)">
            <path d="M110 60C110 87.6142 87.6142 110 60 110C32.3858 110 10 87.6142 10 60C10 32.3858 32.3858 10 60 10C87.6142 10 110 32.3858 110 60Z" fill="#1F2937"/>
            <path d="M100 60C100 82.0914 82.0914 100 60 100C37.9086 100 20 82.0914 20 60C20 37.9086 37.9086 20 60 20C82.0914 20 100 37.9086 100 60Z" fill="#10B981"/>
            <text x="60" y="50" textAnchor="middle" fill="white" fontSize="14" fontWeight="bold" fontFamily="Montserrat">GARANTÍA</text>
            <text x="60" y="70" textAnchor="middle" fill="white" fontSize="24" fontWeight="bold" fontFamily="Montserrat">7 DÍAS</text>
            <text x="60" y="88" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold" fontFamily="Montserrat">100% SATISFACCIÓN</text>
        </g>
    </svg>
);


const CTAButton = ({ text = "¡QUIERO EMPEZAR AHORA!" }) => (
    <a href="#oferta" className="cta-button mt-8 inline-block bg-emerald-600 text-white font-bold text-xl md:text-2xl py-4 px-10 rounded-full shadow-lg hover:bg-emerald-700 transform transition duration-300 ease-in-out">
        {text}
    </a>
);

// --- Component Section: Header ---
const Header = () => (
    <header className="text-center pt-16 pb-12 px-4">
        <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-black text-gray-900 leading-tight drop-shadow-md">
                Despídete de las Dietas y Transforma Tu Vida en 30 Días
            </h1>
            <p className="mt-6 text-lg md:text-xl text-gray-700 max-w-3xl mx-auto">
                Descubre el plan personalizado para perder peso de forma saludable, comiendo delicioso y recuperando la confianza en ti misma.
            </p>
        </div>
    </header>
);

// --- Component Section: Emotional Connection ---
const EmotionalConnection = () => (
    <section className="py-12 md:py-16 px-4">
        <div className="max-w-3xl mx-auto bg-white p-8 rounded-2xl shadow-2xl">
            <h2 className="text-3xl font-bold text-center text-emerald-600 mb-8">¿Cansada del ciclo sin fin?</h2>
            <div className="space-y-4 text-gray-700 text-left text-lg">
                <div className="flex items-center"><XCircleIcon /><span>Has probado dietas "milagro" que solo te dejan con más frustración.</span></div>
                <div className="flex items-center"><XCircleIcon /><span>La ropa que amas ya no te queda y evitas las fotos.</span></div>
                <div className="flex items-center"><XCircleIcon /><span>Te sientes sin energía y la ansiedad por comer te domina.</span></div>
            </div>
            <div className="mt-8 pt-6 border-t border-gray-200">
                <h3 className="text-2xl text-center font-bold text-gray-800">Ahora, imagina esto...</h3>
                <p className="mt-4 text-center text-lg text-gray-700">
                    Despertar cada mañana llena de vitalidad, mirarte al espejo y amar lo que ves. Sentirte segura, poderosa y en control de tu bienestar. <span className="font-bold text-emerald-600">Esa es la transformación que te espera. Y empieza hoy.</span>
                </p>
                <div className="text-center">
                    <CTAButton />
                </div>
            </div>
        </div>
    </section>
);

// --- Component Section: What You Get ---
const WhatYouGet = () => (
    <section className="py-12 md:py-16 px-4 bg-emerald-50/50">
        <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Tu Camino Hacia la Transformación</h2>
            <p className="text-lg text-gray-600 mb-12">Recibirás un kit completo para asegurar tu éxito:</p>
            <div className="grid md:grid-cols-2 gap-8 text-left">
                <div className="bg-white p-6 rounded-xl shadow-lg border-t-4 border-emerald-400">
                    <h3 className="text-xl font-bold text-emerald-800 mb-2">Plan de Alimentación Personalizado (30 Días)</h3>
                    <p className="text-gray-600">Creado para ti, con comidas deliciosas y fáciles que aceleran tu metabolismo sin que pases hambre.</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-lg border-t-4 border-emerald-400">
                    <h3 className="text-xl font-bold text-emerald-800 mb-2">Guía de Recetas Rápidas y Sabrosas</h3>
                    <p className="text-gray-600">Decenas de opciones para todas tus comidas, listas en minutos. ¡Comer saludable nunca fue tan placentero!</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-lg border-t-4 border-emerald-400">
                    <h3 className="text-xl font-bold text-emerald-800 mb-2">Listas de Compras Semanales</h3>
                    <p className="text-gray-600">Ahorra tiempo y dinero. Te damos la lista exacta para que vayas al supermercado sin estrés ni dudas.</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-lg border-t-4 border-emerald-400">
                    <h3 className="text-xl font-bold text-emerald-800 mb-2">Acceso a Comunidad Privada de Apoyo</h3>
                    <p className="text-gray-600">Nunca estarás sola. Conéctate con otras mujeres como tú, comparte logros y mantente motivada cada día.</p>
                </div>
            </div>
        </div>
    </section>
);

// --- Component Section: Why It Works ---
const WhyItWorks = () => (
    <section className="py-12 md:py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-10">¿Por qué este método SÍ funciona y es diferente?</h2>
            <div className="space-y-6 text-left">
                <div className="flex items-start bg-white p-6 rounded-lg shadow-xl"><CheckCircleIcon /><div><h3 className="font-bold text-lg text-gray-800">Se adapta a TU vida (y no al revés)</h3><p className="text-gray-600">Es un plan flexible y realista, diseñado para la mujer latina moderna, ocupada y multifacética.</p></div></div>
                <div className="flex items-start bg-white p-6 rounded-lg shadow-xl"><CheckCircleIcon /><div><h3 className="font-bold text-lg text-gray-800">Cero dietas extremas ni efecto rebote</h3><p className="text-gray-600">Te enseñamos a crear hábitos sostenibles para que los resultados no solo lleguen, sino que se queden para siempre.</p></div></div>
                <div className="flex items-start bg-white p-6 rounded-lg shadow-xl"><CheckCircleIcon /><div><h3 className="font-bold text-lg text-gray-800">Basado en ciencia, no en mitos</h3><p className="text-gray-600">Nuestro enfoque se basa en nutrición balanceada que acelera tu metabolismo de forma natural y segura.</p></div></div>
            </div>
        </div>
    </section>
);

// --- Component Section: Testimonials ---
const Testimonials = () => (
    <section className="py-12 md:py-16 px-4 bg-emerald-50/50">
        <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-10">Mujeres reales, resultados que inspiran</h2>
            <div className="space-y-8">
                {[
                    { name: "Sofía R.", age: 32, country: "Bogotá, Colombia", img: "1027", quote: "¡Perdí 6 kilos en un mes y lo mejor es que no sentí que estaba a dieta! Aprendí a comer rico y sano. Mi energía está por los cielos y volví a ponerme los jeans que amaba. ¡Mil gracias!" },
                    { name: "Valentina G.", age: 28, country: "Buenos Aires, Argentina", img: "1011", quote: "Era muy escéptica, pero por este precio decidí probar. Fue la mejor decisión. El plan es súper fácil de seguir y la comunidad me motivó muchísimo. Me siento más ligera, más feliz y con más confianza." },
                    { name: "Isabella M.", age: 41, country: "Ciudad de México, México", img: "1005", quote: "Después de dos hijos, pensé que nunca recuperaría mi figura. Este plan me demostró que estaba equivocada. No solo bajé de peso, mi relación con la comida cambió por completo. ¡Es una verdadera transformación!" }
                ].map(t => (
                    <div key={t.name} className="bg-white p-6 rounded-xl shadow-lg transform transition hover:scale-105 duration-300">
                        <div className="flex items-center mb-4">
                            <img src={`https://picsum.photos/id/${t.img}/50/50`} alt={t.name} className="w-14 h-14 rounded-full mr-4 border-2 border-emerald-300" />
                            <div><p className="font-bold text-gray-800">{t.name}, {t.age} años</p><p className="text-sm text-gray-500">{t.country}</p></div>
                            <div className="ml-auto flex"><StarIcon /><StarIcon /><StarIcon /><StarIcon /><StarIcon /></div>
                        </div>
                        <p className="text-gray-600 italic">"{t.quote}"</p>
                    </div>
                ))}
            </div>
        </div>
    </section>
);

// --- Component Section: Offer & CTA ---
const OfferCTA = () => (
    <section id="oferta" className="py-16 md:py-20 px-4">
        <div className="max-w-3xl mx-auto bg-white p-8 md:p-10 rounded-3xl shadow-2xl border-4 border-emerald-500 text-center ring-8 ring-emerald-200/50">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Tu transformación completa a un precio que no volverás a ver</h2>
            <p className="text-gray-600 mt-4 text-lg mb-8">Esto es lo que te llevas hoy con acceso inmediato y para siempre:</p>
            
            <div className="text-left max-w-md mx-auto space-y-2 mb-8">
                <div className="flex justify-between items-center"><CheckCircleIcon className="w-6 h-6 text-emerald-600 mr-2" /><span>Plan de Alimentación Personalizado</span> <span className="font-semibold text-gray-500 line-through">Valor $47</span></div>
                <div className="flex justify-between items-center"><CheckCircleIcon className="w-6 h-6 text-emerald-600 mr-2" /><span>Guía de Recetas Rápidas y Sabrosas</span> <span className="font-semibold text-gray-500 line-through">Valor $27</span></div>
                <div className="flex justify-between items-center"><CheckCircleIcon className="w-6 h-6 text-emerald-600 mr-2" /><span>Listas de Compras Semanales</span> <span className="font-semibold text-gray-500 line-through">Valor $17</span></div>
                <div className="flex justify-between items-center"><CheckCircleIcon className="w-6 h-6 text-emerald-600 mr-2" /><span>Acceso a Comunidad Privada</span> <span className="font-semibold text-gray-500 line-through">Valor $27</span></div>
            </div>

            <div className="bg-emerald-100/70 rounded-xl p-4">
                <span className="text-xl text-gray-600">Valor Total: <span className="line-through">$118 USD</span></span>
                <p className="text-lg text-gray-800 mt-2">Tu acceso por tiempo limitado:</p>
                <p className="text-7xl md:text-8xl font-black text-emerald-600 my-1 drop-shadow-lg">Solo $9 <span className="text-3xl">USD</span></p>
                <p className="font-semibold text-gray-700">(Pago único, acceso de por vida)</p>
            </div>
            
            <p className="text-gray-600 mt-8">Por menos de lo que cuestan dos cafés, estás invirtiendo en tu salud, tu confianza y tu felicidad. ¿Estás lista para el cambio?</p>
            <CTAButton />
        </div>
    </section>
);

// --- Component Section: Guarantee ---
const Guarantee = () => (
    <section className="pb-12 md:pb-16 px-4">
        <div className="max-w-3xl mx-auto flex flex-col md:flex-row items-center bg-gray-800 text-white p-8 rounded-2xl shadow-xl">
            <GuaranteeSealIcon />
            <div>
                <h3 className="text-2xl font-bold text-center md:text-left text-emerald-400">Tu Riesgo es Absolutamente CERO</h3>
                <p className="mt-2 text-center md:text-left text-gray-300">
                    Tienes 7 días completos para explorar todo el plan. Si por cualquier motivo sientes que no es para ti, solo envíanos un correo y te devolveremos el 100% de tu dinero. Sin preguntas, sin demoras. Tu transformación está garantizada.
                </p>
            </div>
        </div>
    </section>
);

// --- Component Section: FAQ ---
const FaqItem: React.FC<{ question: string; answer: string }> = ({ question, answer }) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="border-b border-gray-200 last:border-b-0">
            <button onClick={() => setIsOpen(!isOpen)} className="w-full flex justify-between items-center text-left py-5 px-2">
                <h4 className="font-semibold text-lg text-gray-800">{question}</h4>
                <span className="text-emerald-600 transition-transform duration-300" style={{ transform: isOpen ? 'rotate(180deg)' : 'none' }}>
                    {isOpen ? <MinusIcon/> : <PlusIcon/>}
                </span>
            </button>
            <div className={`grid transition-all duration-500 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                <div className="overflow-hidden">
                    <p className="pb-5 px-2 text-gray-600">{answer}</p>
                </div>
            </div>
        </div>
    );
};

const FAQ = () => {
    const faqs = [
        { q: "¿Esto funciona si no tengo tiempo?", a: "¡Absolutamente! El plan está diseñado para mujeres ocupadas. Las recetas son rápidas (la mayoría en menos de 20 minutos) y el plan es flexible para que lo adaptes a tu horario, no al revés." },
        { q: "¿Debo hacer ejercicio obligatoriamente?", a: "El plan se enfoca 80% en la nutrición, que es la clave. El ejercicio es un complemento que recomendamos para acelerar resultados y mejorar tu salud, pero no es obligatorio para ver cambios significativos." },
        { q: "¿Y si no sé cocinar?", a: "¡No te preocupes! Las recetas son súper sencillas, con instrucciones paso a paso que cualquiera puede seguir. Además, en la comunidad privada puedes pedir consejos y trucos." },
        { q: "¿Es un pago único o debo pagar cada mes?", a: "Es un ÚNICO pago de $9 USD. No hay cargos ocultos ni suscripciones. Con este pago tienes acceso para siempre a todo el material y futuras actualizaciones." }
    ];

    return (
        <section className="py-12 md:py-16 px-4">
            <div className="max-w-3xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-10">Resolvemos tus últimas dudas</h2>
                <div className="bg-white p-2 sm:p-6 rounded-2xl shadow-xl">
                    {faqs.map((faq, index) => <FaqItem key={index} question={faq.q} answer={faq.a} />)}
                </div>
            </div>
        </section>
    );
};

// --- Main App Component ---
export default function App() {
    return (
        <div className="min-h-screen">
            <main>
                <Header />
                <EmotionalConnection />
                <WhatYouGet />
                <WhyItWorks />
                <Testimonials />
                <OfferCTA />
                <Guarantee />
                <FAQ />
                <footer className="text-center py-10 px-4 bg-emerald-50/30">
                    <div className="mb-6">
                        <h3 className="text-2xl font-bold text-gray-800">¿Lista para empezar tu cambio?</h3>
                        <p className="text-gray-600 mt-2">No esperes un día más para convertirte en la mujer que quieres ser.</p>
                        <CTAButton text="Sí, ¡Quiero Mi Plan Ahora por solo $9!" />
                    </div>
                    <p className="text-gray-500 text-sm">&copy; 2024 Cambia Tu Vida. Todos los derechos reservados.</p>
                    <p className="text-gray-500 text-xs mt-2 max-w-2xl mx-auto">Este sitio no está afiliado a Facebook ni a ninguna entidad de Facebook. Una vez que abandonas Facebook, la responsabilidad no es de ellos sino de nuestro sitio web. Hacemos todos los esfuerzos para indicar y mostrar claramente todas las pruebas del producto y utilizamos resultados reales. No vendemos tu correo electrónico ni ninguna información a terceros. Nunca hacemos ningún tipo de spam.</p>
                </footer>
            </main>
        </div>
    );
}