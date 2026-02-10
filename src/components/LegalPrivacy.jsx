import React, { useEffect } from 'react';

export default function LegalPrivacy() {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="bg-slate-50 min-h-screen py-20">
            <div className="container mx-auto px-4 max-w-4xl">
                <div className="bg-white p-8 md:p-12 rounded-2xl shadow-xl border border-slate-200">
                    <h1 className="text-3xl md:text-4xl font-serif font-bold text-dk-primary mb-8 border-b pb-4">
                        Política de Privacidad
                    </h1>

                    <div className="prose prose-slate max-w-none text-slate-700 space-y-6">
                        <p className="font-bold text-sm text-slate-500">Última actualización: 13 de noviembre de 2024</p>

                        <p>Esta Política de Privacidad describe Nuestras políticas y procedimientos sobre la recopilación, uso y divulgación de Su información cuando utiliza el Servicio y le informa sobre Sus derechos de privacidad y cómo la ley lo protege.</p>
                        <p>Utilizamos Sus datos personales para proporcionar y mejorar el Servicio. Al utilizar el Servicio, Usted acepta la recopilación y uso de información de acuerdo con esta Política de Privacidad.</p>

                        <h2 className="text-xl font-bold text-dk-secondary mt-6">Interpretación y Definiciones</h2>

                        <h3 className="text-lg font-bold text-dk-primary mt-4">Interpretación</h3>
                        <p>Las palabras cuya letra inicial está en mayúscula tienen significados definidos bajo las siguientes condiciones. Las siguientes definiciones tendrán el mismo significado independientemente de si aparecen en singular o en plural.</p>

                        <h3 className="text-lg font-bold text-dk-primary mt-4">Definiciones</h3>
                        <p>Para los propósitos de esta Política de Privacidad:</p>
                        <ul className="list-disc pl-5 space-y-2">
                            <li><strong>Cuenta</strong> significa una cuenta única creada para que Usted acceda a nuestro Servicio o partes de nuestro Servicio.</li>
                            <li><strong>Afiliado</strong> significa una entidad que controla, es controlada por o está bajo control común con una parte, donde "control" significa propiedad del 50% o más de las acciones, participación accionaria u otros valores con derecho a voto para la elección de directores u otra autoridad de gestión.</li>
                            <li><strong>Compañía</strong> (referida como "la Compañía", "Nosotros" o "Nuestro" en este Acuerdo) se refiere a Case Settlement Now.</li>
                            <li><strong>Cookies</strong> son archivos pequeños que se colocan en Su computadora, dispositivo móvil o cualquier otro dispositivo por un sitio web, que contienen los detalles de Su historial de navegación en ese sitio web entre sus muchos usos.</li>
                            <li><strong>País</strong> se refiere a: California, Estados Unidos</li>
                            <li><strong>Dispositivo</strong> significa cualquier dispositivo que pueda acceder al Servicio, como una computadora, un teléfono celular o una tableta digital.</li>
                            <li><strong>Datos Personales</strong> es cualquier información que se relaciona con un individuo identificado o identificable.</li>
                            <li><strong>Servicio</strong> se refiere al Sitio Web.</li>
                            <li><strong>Proveedor de Servicios</strong> significa cualquier persona natural o jurídica que procesa los datos en nombre de la Compañía.</li>
                            <li><strong>Datos de Uso</strong> se refiere a datos recopilados automáticamente, ya sea generados por el uso del Servicio o desde la infraestructura del Servicio mismo.</li>
                            <li><strong>Sitio Web</strong> se refiere a Case Settlement Now, accesible desde https://casesettlementnow.com/</li>
                            <li><strong>Usted</strong> significa el individuo que accede o utiliza el Servicio, o la compañía u otra entidad legal en cuyo nombre dicho individuo accede o utiliza el Servicio, según corresponda.</li>
                        </ul>

                        <h2 className="text-xl font-bold text-dk-secondary mt-6">Recopilación y Uso de Sus Datos Personales</h2>

                        <h3 className="text-lg font-bold text-dk-primary mt-4">Tipos de Datos Recopilados</h3>

                        <h4 className="text-base font-bold text-slate-800 mt-2">Datos Personales</h4>
                        <p>Mientras utiliza Nuestro Servicio, podemos pedirle que nos proporcione cierta información de identificación personal que puede usarse para contactarlo o identificarlo. La información de identificación personal puede incluir, entre otros:</p>
                        <ul className="list-disc pl-5 space-y-1">
                            <li>Dirección de correo electrónico</li>
                            <li>Nombre y apellido</li>
                            <li>Número de teléfono</li>
                            <li>Dirección, Estado, Provincia, Código ZIP/Postal, Ciudad</li>
                            <li>Datos de Uso</li>
                        </ul>

                        <h4 className="text-base font-bold text-slate-800 mt-4">Datos de Uso</h4>
                        <p>Los Datos de Uso se recopilan automáticamente al utilizar el Servicio.</p>
                        <p>Los Datos de Uso pueden incluir información como la dirección de Protocolo de Internet de Su Dispositivo (por ejemplo, dirección IP), tipo de navegador, versión del navegador, las páginas de nuestro Servicio que visita, la hora y fecha de Su visita, el tiempo transcurrido en esas páginas, identificadores únicos de dispositivo y otros datos de diagnóstico.</p>

                        <h3 className="text-lg font-bold text-dk-primary mt-4">Tecnologías de Seguimiento y Cookies</h3>
                        <p>Utilizamos Cookies y tecnologías de seguimiento similares para rastrear la actividad en Nuestro Servicio y almacenar cierta información. Utilizamos Cookies de Sesión y Persistentes para diversos propósitos.</p>

                        <h2 className="text-xl font-bold text-dk-secondary mt-6">Uso de Sus Datos Personales</h2>
                        <p>La Compañía puede usar Datos Personales para los siguientes propósitos:</p>
                        <ul className="list-disc pl-5 space-y-2">
                            <li>Para proporcionar y mantener nuestro Servicio</li>
                            <li>Para administrar Su Cuenta</li>
                            <li>Para contactarlo por correo electrónico, llamadas telefónicas, SMS</li>
                            <li>Para proporcionarle noticias y ofertas especiales</li>
                            <li>Para gestionar Sus solicitudes</li>
                            <li>Para transferencias comerciales</li>
                        </ul>

                        <h2 className="text-xl font-bold text-dk-secondary mt-6">Retención de Sus Datos Personales</h2>
                        <p>La Compañía retendrá Sus Datos Personales solo durante el tiempo que sea necesario para los propósitos establecidos en esta Política de Privacidad.</p>

                        <h2 className="text-xl font-bold text-dk-secondary mt-6">Seguridad de Sus Datos Personales</h2>
                        <p>La seguridad de Sus Datos Personales es importante para Nosotros, pero recuerde que ningún método de transmisión por Internet es 100% seguro.</p>

                        <h2 className="text-xl font-bold text-dk-secondary mt-6">Privacidad de los Niños</h2>
                        <p>Nuestro Servicio no se dirige a menores de 13 años. No recopilamos intencionalmente información de identificación personal de menores de 13 años.</p>

                        <h2 className="text-xl font-bold text-dk-secondary mt-6">Cambios a esta Política de Privacidad</h2>
                        <p>Podemos actualizar Nuestra Política de Privacidad de vez en cuando. Le notificaremos cualquier cambio publicando la nueva Política de Privacidad en esta página.</p>

                        <h2 className="text-xl font-bold text-dk-secondary mt-6">Contáctenos</h2>
                        <p>Si tiene alguna pregunta sobre esta Política de Privacidad, puede contactarnos:</p>
                        <p>Por correo electrónico: <a href="mailto:info@casesettlementnow.com" className="text-dk-accent hover:underline">info@casesettlementnow.com</a></p>

                    </div>
                </div>
            </div>
        </div>
    );
}
