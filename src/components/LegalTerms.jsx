import React, { useEffect } from 'react';

export default function LegalTerms() {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="bg-slate-50 min-h-screen py-20">
            <div className="container mx-auto px-4 max-w-4xl">
                <div className="bg-white p-8 md:p-12 rounded-2xl shadow-xl border border-slate-200">
                    <h1 className="text-3xl md:text-4xl font-serif font-bold text-dk-primary mb-8 border-b pb-4">
                        Términos de Servicio
                    </h1>

                    <div className="prose prose-slate max-w-none text-slate-700 space-y-6">
                        <p className="font-bold text-sm text-slate-500">Última actualización: 11 de diciembre de 2025</p>

                        <p>Bienvenido a Case Settlement Now. Estos Términos de Servicio ("Términos", "Acuerdo") rigen su uso de nuestro sitio web ubicado en https://casesettlementnow.com ("Servicio") y cualquier servicio relacionado proporcionado por Case Settlement Now ("Compañía", "Nosotros" o "Nuestro").</p>

                        <p>Al acceder o utilizar el Servicio, usted acepta estar sujeto a estos Términos. Si no está de acuerdo con estos Términos, no puede acceder ni utilizar el Servicio.</p>

                        <h2 className="text-xl font-bold text-dk-secondary mt-6">Interpretación y Definiciones</h2>

                        <h3 className="text-lg font-bold text-dk-primary mt-4">Interpretación</h3>
                        <p>Las palabras con letras iniciales en mayúscula tienen significados definidos bajo las siguientes condiciones. Estas definiciones se aplican ya sea que los términos aparezcan en forma singular o plural.</p>

                        <h3 className="text-lg font-bold text-dk-primary mt-4">Definiciones</h3>
                        <ul className="list-disc pl-5 space-y-2">
                            <li><strong>Cuenta</strong> significa una cuenta única creada para que Usted acceda a nuestro Servicio o partes de nuestro Servicio.</li>
                            <li><strong>Afiliado</strong> significa una entidad que controla, es controlada por o está bajo control común con una parte.</li>
                            <li><strong>Compañía</strong> se refiere a Case Settlement Now.</li>
                            <li><strong>Servicio</strong> se refiere al Sitio Web y todos los servicios ofrecidos a través de él.</li>
                            <li><strong>Proveedor de Servicios</strong> significa cualquier compañía o individuo de terceros empleado para facilitar, proporcionar o asistir con el Servicio.</li>
                            <li><strong>Usuario, Usted o Su</strong> significa el individuo o entidad legal que accede o utiliza el Servicio.</li>
                            <li><strong>Sitio Web</strong> se refiere a Case Settlement Now, accesible desde https://casesettlementnow.com.</li>
                        </ul>

                        <h2 className="text-xl font-bold text-dk-secondary mt-6">Uso de Nuestro Servicio</h2>

                        <h3 className="text-lg font-bold text-dk-primary mt-4">Elegibilidad</h3>
                        <p>Debe tener al menos 18 años y ser capaz de celebrar un acuerdo legalmente vinculante para usar el Servicio.</p>

                        <h3 className="text-lg font-bold text-dk-primary mt-4">Propósito</h3>
                        <p>El Servicio está destinado a proporcionar información, orientación y asistencia de reclamos relacionados con accidentes de vehículos motorizados (MVA).</p>

                        <h3 className="text-lg font-bold text-dk-primary mt-4">Responsabilidades de la Cuenta</h3>
                        <p>Usted es responsable de mantener la confidencialidad de la información de Su Cuenta y es responsable de toda actividad que ocurra bajo Su Cuenta. Acepta notificarnos de inmediato de cualquier uso no autorizado.</p>

                        <h3 className="text-lg font-bold text-dk-primary mt-4">Restricciones</h3>
                        <p>Usted acepta no:</p>
                        <ul className="list-disc pl-5 space-y-2">
                            <li>Usar el Servicio para ningún propósito ilegal.</li>
                            <li>Interferir o intentar interrumpir el Servicio.</li>
                            <li>Usar sistemas automatizados o software para extraer datos del Servicio.</li>
                            <li>Hacerse pasar por cualquier persona o entidad o representar falsamente su afiliación con cualquier persona o entidad.</li>
                        </ul>

                        <h2 className="text-xl font-bold text-dk-secondary mt-6">Envío de Reclamos</h2>

                        <h3 className="text-lg font-bold text-dk-primary mt-4">Exactitud de la Información</h3>
                        <p>Usted acepta proporcionar información precisa y completa al enviar reclamos o interactuar con el Servicio.</p>

                        <h3 className="text-lg font-bold text-dk-primary mt-4">Elegibilidad</h3>
                        <p>No todos los usuarios pueden calificar para asistencia legal o servicios de acuerdo. Nos reservamos el derecho de descalificar cualquier reclamo basado en criterios de elegibilidad o falta de información suficiente.</p>

                        <h2 className="text-xl font-bold text-dk-secondary mt-6">Pago y Tarifas</h2>
                        <p>Actualmente, el Servicio se ofrece de forma gratuita para usuarios que envían consultas o reclamos. Si se introducen servicios pagos, dichas tarifas se divulgarán claramente y se requerirá el pago antes de que se proporcione el servicio.</p>

                        <h2 className="text-xl font-bold text-dk-secondary mt-6">Propiedad Intelectual</h2>
                        <p>Todo el contenido, logotipos, gráficos y materiales proporcionados a través del Servicio son propiedad de Case Settlement Now o sus licenciatarios y están protegidos por derechos de autor, marcas registradas y otras leyes de propiedad intelectual. Usted no puede reproducir, distribuir o crear obras derivadas sin nuestro permiso expreso por escrito.</p>

                        <h2 className="text-xl font-bold text-dk-secondary mt-6">Limitación de Responsabilidad</h2>
                        <p>En la medida máxima permitida por la ley, Case Settlement Now no será responsable de:</p>
                        <ul className="list-disc pl-5 space-y-2">
                            <li>Cualquier daño directo, indirecto, incidental, especial o consecuente que surja del uso del Servicio.</li>
                            <li>Errores, omisiones o inexactitudes en la información proporcionada.</li>
                            <li>Retrasos o fallas en el procesamiento de reclamos.</li>
                        </ul>

                        <h2 className="text-xl font-bold text-dk-secondary mt-6">Descargo de Responsabilidad</h2>
                        <p>El Servicio se proporciona solo con fines informativos y no constituye asesoramiento legal. Debe consultar a un abogado calificado con respecto a sus circunstancias individuales.</p>

                        <h2 className="text-xl font-bold text-dk-secondary mt-6">Ley Aplicable</h2>
                        <p>Estos Términos se rigen y se interpretan de acuerdo con las leyes de Wyoming, Estados Unidos. Cualquier disputa que surja bajo estos Términos estará sujeta a la jurisdicción exclusiva de los tribunales ubicados en Wyoming.</p>

                        <h2 className="text-xl font-bold text-dk-secondary mt-6">Cambios a los Términos</h2>
                        <p>Podemos actualizar estos Términos de vez en cuando. Cualquier cambio se publicará en esta página con una fecha actualizada de "Última actualización". El uso continuo del Servicio después de dichos cambios constituye su aceptación de los Términos actualizados.</p>

                        <h2 className="text-xl font-bold text-dk-secondary mt-6">Socio de Marketing</h2>
                        <p>DK Law – Lesiones, Accidentes y Más<br />611 Anton Blvd, Costa Mesa, CA 92626</p>

                        <h2 className="text-xl font-bold text-dk-secondary mt-6">Contáctenos</h2>
                        <p>Si tiene alguna pregunta sobre estos Términos, puede contactarnos:</p>
                        <p>Por correo electrónico: <a href="mailto:info@casesettlementnow.com" className="text-dk-accent hover:underline">info@casesettlementnow.com</a></p>

                    </div>
                </div>
            </div>
        </div>
    );
}
