import React, { useEffect } from 'react';

export default function LegalDisclaimer() {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="bg-slate-50 min-h-screen py-20">
            <div className="container mx-auto px-4 max-w-4xl">
                <div className="bg-white p-8 md:p-12 rounded-2xl shadow-xl border border-slate-200">
                    <h1 className="text-3xl md:text-4xl font-serif font-bold text-dk-primary mb-8 border-b pb-4">
                        Descargo de Responsabilidad
                    </h1>

                    <div className="prose prose-slate max-w-none text-slate-700 space-y-8">

                        <div>
                            <h3 className="text-lg font-bold text-dk-secondary mb-2">General</h3>
                            <p className="uppercase text-sm border-l-4 border-yellow-500 pl-3">
                                PUBLICIDAD. DK LAW – LESIONES, ACCIDENTES Y MÁS, PC, ES UN BUFETE DE ABOGADOS DE LESIONES PERSONALES, CON LICENCIA EN CALIFORNIA. LOS RESULTADOS PASADOS NO GARANTIZAN UN RESULTADO SIMILAR. LAS UBICACIONES DE LAS OFICINAS Y LA INFORMACIÓN ADICIONAL SE PUEDEN ENCONTRAR EN WWW.DKLAW.COM.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-lg font-bold text-dk-secondary mb-2">Video de Empleado (No Abogado)</h3>
                            <p className="uppercase text-sm border-l-4 border-slate-300 pl-3">
                                PUBLICIDAD. DK LAW – LESIONES, ACCIDENTES Y MÁS, PC, ES UN BUFETE DE ABOGADOS DE LESIONES PERSONALES, CON LICENCIA EN CALIFORNIA. EL INDIVIDUO REPRESENTADO NO ES ABOGADO. LOS RESULTADOS PASADOS NO GARANTIZAN UN RESULTADO SIMILAR. LAS UBICACIONES DE LAS OFICINAS Y LA INFORMACIÓN ADICIONAL SE PUEDEN ENCONTRAR EN WWW.DKLAW.COM.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-lg font-bold text-dk-secondary mb-2">Modelos Profesionales</h3>
                            <p className="uppercase text-sm border-l-4 border-slate-300 pl-3">
                                PUBLICIDAD. DK LAW – LESIONES, ACCIDENTES Y MÁS, PC, ES UN BUFETE DE ABOGADOS DE LESIONES PERSONALES, CON LICENCIA EN CALIFORNIA. LOS INDIVIDUOS REPRESENTADOS SON MODELOS PROFESIONALES PAGADOS Y NO REPRESENTAN CLIENTES REALES DE ESTE BUFETE. LOS RESULTADOS PASADOS NO GARANTIZAN UN RESULTADO SIMILAR. LAS UBICACIONES DE LAS OFICINAS Y LA INFORMACIÓN ADICIONAL SE PUEDEN ENCONTRAR EN WWW.DKLAW.COM.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-lg font-bold text-dk-secondary mb-2">Modelo con IA</h3>
                            <p className="uppercase text-sm border-l-4 border-slate-300 pl-3">
                                PUBLICIDAD. DK LAW – LESIONES, ACCIDENTES Y MÁS, PC, ES UN BUFETE DE ABOGADOS DE LESIONES PERSONALES, CON LICENCIA EN CALIFORNIA. LOS INDIVIDUOS REPRESENTADOS SON MODELOS GENERADOS POR COMPUTADORA Y NO REPRESENTAN CLIENTES REALES DE ESTE BUFETE. LOS RESULTADOS PASADOS NO GARANTIZAN UN RESULTADO SIMILAR. LAS UBICACIONES DE LAS OFICINAS Y LA INFORMACIÓN ADICIONAL SE PUEDEN ENCONTRAR EN WWW.DKLAW.COM.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-lg font-bold text-dk-secondary mb-2">Escena de Accidente Automovilístico/Dramatización</h3>
                            <p className="uppercase text-sm border-l-4 border-slate-300 pl-3">
                                PUBLICIDAD. DK LAW – LESIONES, ACCIDENTES Y MÁS, PC, ES UN BUFETE DE ABOGADOS DE LESIONES PERSONALES, CON LICENCIA EN CALIFORNIA. LAS REPRESENTACIONES VISUALES DE ALGUNOS EVENTOS SON DRAMATIZACIONES. LOS RESULTADOS PASADOS NO GARANTIZAN UN RESULTADO SIMILAR. LAS UBICACIONES DE LAS OFICINAS Y LA INFORMACIÓN ADICIONAL SE PUEDEN ENCONTRAR EN WWW.DKLAW.COM.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-lg font-bold text-dk-secondary mb-2">Escenas de Accidente Automovilístico con Modelos</h3>
                            <p className="uppercase text-sm border-l-4 border-slate-300 pl-3">
                                PUBLICIDAD. DK LAW – LESIONES, ACCIDENTES Y MÁS, PC, ES UN BUFETE DE ABOGADOS DE LESIONES PERSONALES, CON LICENCIA EN CALIFORNIA. DRAMATIZACIÓN; ALGUNOS INDIVIDUOS REPRESENTADOS SON MODELOS PROFESIONALES PAGADOS Y NO REPRESENTAN CLIENTES REALES DE ESTE BUFETE. LOS RESULTADOS PASADOS NO GARANTIZAN UN RESULTADO SIMILAR. LAS UBICACIONES DE LAS OFICINAS Y LA INFORMACIÓN ADICIONAL SE PUEDEN ENCONTRAR EN WWW.DKLAW.COM.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-lg font-bold text-dk-secondary mb-2">Descargo de Responsabilidad de Monto de Acuerdo (con bufete externo)</h3>
                            <p className="uppercase text-sm border-l-4 border-slate-300 pl-3">
                                PUBLICIDAD. DK LAW – LESIONES, ACCIDENTES Y MÁS, PC, ES UN BUFETE DE ABOGADOS DE LESIONES PERSONALES, CON LICENCIA EN CALIFORNIA. ALGUNOS ACUERDOS Y VEREDICTOS SE LOGRARON MEDIANTE COLABORACIÓN CON ABOGADOS EXTERNOS Y BUFETES DE ABOGADOS ASOCIADOS. SIN GARANTÍA DE RESULTADO. LOS RESULTADOS DEPENDEN DE LOS HECHOS ÚNICOS Y LA LEY APLICABLE DE CADA CASO. LAS UBICACIONES DE LAS OFICINAS Y LA INFORMACIÓN ADICIONAL SE PUEDEN ENCONTRAR EN WWW.DKLAW.COM.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-lg font-bold text-dk-secondary mb-2">Voz en Off</h3>
                            <p className="uppercase text-sm border-l-4 border-slate-300 pl-3">
                                PUBLICIDAD. DK LAW – LESIONES, ACCIDENTES Y MÁS, PC, ES UN BUFETE DE ABOGADOS DE LESIONES PERSONALES, CON LICENCIA EN CALIFORNIA. LA VOZ EN OFF ES REALIZADA POR UN PORTAVOZ PROFESIONAL PAGADO. LOS RESULTADOS PASADOS NO GARANTIZAN UN RESULTADO SIMILAR. LAS UBICACIONES DE LAS OFICINAS Y LA INFORMACIÓN ADICIONAL SE PUEDEN ENCONTRAR EN WWW.DKLAW.COM.
                            </p>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
}
