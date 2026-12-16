import type { AuditItem } from '../types/audit';
import type { BrandAuditReference } from './lastBrandAuditReference';

// Fuente: 2026-11-15_20-17-50_Retailaudit_AUTOSOLS.R.L.pdf.
// Auditoría 73973, Jujuy, finalizada el 7 de noviembre de 2025.
// Referencia histórica: no modifica el estado ni las evidencias del checklist actual.
export const JUJUY_AUDIT_DATE = '07/11/2025';
const REFERENCE_BY_ITEM_ID: Record<string, BrandAuditReference> = {
  "item-1": {
    "result": "Cumplido",
    "scope": "VW After Sales, VW Sales, VWCV After Sales, VWCV Sales",
    "note": "Se evidencia acuerdo de BP en Salesforce"
  },
  "item-2": {
    "result": "Cumplido",
    "scope": "VW After Sales, VW Sales, VWCV After Sales, VWCV Sales",
    "note": "- DP: OK se debe profundizar el detalle de la autoridad de cada DP. - MP: OK - FP: OK - PI: OK - Riesgos: OK en PV41 V32riesgos. Ok se monitorea la efectividad de las medidas, se debe profundizar con más detalle. - POLÍTICA: Calidad OK // MA OK - REUNION QM: OK Cada 3 meses - AUDIT INTERNA: OK 15/10/2025 - GESTIÓN DOCUMENTAL: OK. Se evidencia PROCEDIMIENTO DE INFORMACIÓN DOCUMENTADA (GC-P-GRAL-01) - OBJ.PV Y VTS: OK"
  },
  "item-3": {
    "result": "Cumplido",
    "scope": "VW After Sales, VW Sales, VWCV After Sales, VWCV Sales"
  },
  "item-4": {
    "result": "Cumplido",
    "scope": "VW After Sales, VW Sales, VWCV After Sales, VWCV Sales",
    "note": "CEM: Cierre OCT25. 4,97 ok Encuesta Interna: se gestiona a través de sistema Qality. Tasa de Contactabilidad: Oct25 84% Se evidencia control del proceso, planes de acción y seguimiento OK"
  },
  "item-5": {
    "result": "Cumplido",
    "scope": "VW After Sales, VW Sales, VWCV After Sales, VWCV Sales",
    "note": "NO APLICABLE AL MERCADO ARGENTINO"
  },
  "item-6": {
    "result": "Cumplido",
    "scope": "VW After Sales, VW Sales, VWCV After Sales, VWCV Sales",
    "note": "NO APLICABLE AL MERCADO ARGENTINO"
  },
  "item-7": {
    "result": "Cumplido",
    "scope": "VW After Sales, VW Sales, VWCV After Sales, VWCV Sales",
    "note": "NO APLICABLE AL MERCADO ARGENTINO"
  },
  "item-8": {
    "result": "Cumplido",
    "scope": "VW After Sales, VWCV After Sales",
    "note": "TDT VWA: 30/07/2024 ADM: 94/85 ok // TEC: 105/105 ok TDT INTERNO: 23/10/2025 ADM: 89/85% ok // TEC: 75/105 NO OK // se planifica un nuevo TDT INTERNO para DIC25"
  },
  "item-9": {
    "result": "Cumplido",
    "scope": "VW Sales"
  },
  "item-10": {
    "result": "Cumplido",
    "scope": "VW After Sales, VW Sales, VWCV After Sales, VWCV Sales",
    "note": "Se evidencia el tratamiento y gestión de todos los hallazgos de la auditoria anterior"
  },
  "item-11": {
    "result": "No se ha cumplido",
    "scope": "VW After Sales, VW Sales, VWCV After Sales, VWCV Sales",
    "note": "- ORGANIGRAMA: NO OK No se evidencia la figura del Gerente de Servixio, siendo una figura mandatoria de acuerdo a los estándares de la marca. - DP: OK se debe profundizar el detalle de la autoridad de cada DP.",
    "deviation": "- ORGANIGRAMA: NO OK No se evidencia la figura del Gerente de Servixio, siendo una figura mandatoria de acuerdo a los estándares de la marca.",
    "actionId": "RTA-214766",
    "actionStatus": "Efectividad confirmada",
    "dueDate": "29 ene 2026",
    "correctiveAction": "Se debe incorporar de forma rápida la figura del Gerente de Servicio, de acuerdo a los estándares de la marca.",
    "responsible": "Director General"
  },
  "item-12": {
    "result": "Cumplido",
    "scope": "VW After Sales, VWCV After Sales",
    "note": "Se evidencia datos actualizados en Konviva Ok"
  },
  "item-13": {
    "result": "Cumplido",
    "scope": "VW After Sales, VWCV After Sales",
    "note": "Se deben finalizar las cualificaciones de las siguientes figuras claves: - AS: Carlos Fariña - Gre.Serv: TBD"
  },
  "item-14": {
    "result": "Cumplido",
    "scope": "VW Sales, VWCV Sales"
  },
  "item-15": {
    "result": "Cumplido",
    "scope": "VW Sales, VWCV Sales"
  },
  "item-16": {
    "result": "Cumplido",
    "scope": "VW After Sales, VW Sales, VWCV After Sales, VWCV Sales",
    "note": "Se evidencia control del proceso ok Ref. integridad: Ignacio Ramallo (Gte. legales y Ref. integridad)"
  },
  "item-17": {
    "result": "Cumplido",
    "scope": "VW After Sales, VW Sales, VWCV After Sales, VWCV Sales",
    "note": "Se evidencia PROCESAMIENTO INTERNO EN MATERIA DE COMPLIANCE AUTOSOL. Se comunicó vía LOYAL a todos los colaboradores."
  },
  "item-18": {
    "result": "Cumplido",
    "scope": "VW After Sales, VW Sales, VWCV After Sales, VWCV Sales",
    "note": "Se evidencia comunicación al personal ok"
  },
  "item-19": {
    "result": "Cumplido",
    "scope": "VW After Sales, VW Sales, VWCV After Sales, VWCV Sales",
    "note": "Se evidencia listado con control de proveedores y sus evaluaciones. Contrato marco: OK - CIEL CyP. - ECOAXION."
  },
  "item-20": {
    "result": "Cumplido",
    "scope": "VW After Sales, VW Sales, VWCV After Sales, VWCV Sales",
    "note": "Se evidencia control del proceso OK Se realiza por cada OR de trabajos de terceros"
  },
  "item-21": {
    "result": "Cumplido",
    "scope": "VW Sales, VWCV Sales",
    "note": "Se evidencia control del proceso Tiempo Laboral:29.4min ok Tasa de respuesta: 100% Tasa de conversion: 4% Leads sin responder: 0 Además de Salesforce se gestionan por PowerBi Reporting CENOA."
  },
  "item-22": {
    "result": "Cumplido",
    "scope": "VW After Sales, VW Sales, VWCV After Sales, VWCV Sales",
    "note": "Tasa de contacto 100%"
  },
  "item-23": {
    "result": "Cumplido",
    "scope": "VW After Sales, VW Sales, VWCV After Sales, VWCV Sales"
  },
  "item-24": {
    "result": "Cumplido",
    "scope": "VW After Sales, VW Sales, VWCV After Sales, VWCV Sales",
    "note": "Se evidencian 6 en el Q3 todos con gestión y tratamiento."
  },
  "item-25": {
    "result": "Cumplido",
    "scope": "VW After Sales, VW Sales, VWCV After Sales, VWCV Sales",
    "note": "Se evidencia control del proceso ok. Se gestiona a través del reporte de PowerBi PostVenta QR: set 89 reclamos todos gestionados Reclamo #1 Explicación de las tareas realizadas (plan de acción ok)"
  },
  "item-26": {
    "result": "Cumplido",
    "scope": "VW After Sales, VW Sales, VWCV After Sales, VWCV Sales",
    "note": "Se evidencia control del proceso ok"
  },
  "item-27": {
    "result": "Cumplido",
    "scope": "VW After Sales, VW Sales, VWCV After Sales, VWCV Sales"
  },
  "item-28": {
    "result": "Cumplido",
    "scope": "VW After Sales, VW Sales, VWCV After Sales, VWCV Sales",
    "note": "Se evidencia control del proceso, implementación de campañas de acuerdo a estándares de la marca. - Redes META Y GOOGLE Se evidencian distintas campañas en instagram - página Web acorde a estandares"
  },
  "item-29": {
    "result": "Cumplido",
    "scope": "VW After Sales, VWCV After Sales",
    "note": "Se evidencia control sobre el proceso OK - IMPLEMENTACIÓN DEL SISTEMA GLOBALMENTE ARMONIZADO (GC-PO- MED01) - GESTIÓN GENERAL DE RESIDUOS (GC-P-MED15) - Manifiesto: ECOAXION 01/08/2025 #15849 / Y8 - Cert.Disp.Final: ok en página web - Manifiesto: ECOAXION 23/04/2025 #15481 / Y31 - Cert.Disp.Final: TERMOBORO 08/05/2025 #25-014 / Y31"
  },
  "item-30": {
    "result": "Cumplido",
    "scope": "VW After Sales, VW Sales, VWCV After Sales, VWCV Sales"
  },
  "item-31": {
    "result": "Cumplido",
    "scope": "VW After Sales, VW Sales, VWCV After Sales, VWCV Sales",
    "note": "NO APLICABLE AL MERCADO ARGENTINO"
  },
  "item-32": {
    "result": "Cumplido",
    "scope": "VW After Sales, VW Sales, VWCV After Sales, VWCV Sales",
    "note": "NO APLICABLE AL MERCADO ARGENTINO"
  },
  "item-33": {
    "result": "Cumplido",
    "scope": "VW After Sales, VW Sales, VWCV After Sales, VWCV Sales"
  },
  "item-34": {
    "result": "Cumplido",
    "scope": "VW After Sales, VWCV After Sales",
    "note": "NO APLICABLE AL MERCADO ARGENTINO"
  },
  "item-35": {
    "result": "Cumplido",
    "scope": "VW After Sales, VWCV After Sales",
    "note": "NO APLICABLE AL MERCADO ARGENTINO"
  },
  "item-36": {
    "result": "Cumplido",
    "scope": "VW After Sales, VWCV After Sales",
    "note": "NO APLICABLE AL MERCADO ARGENTINO"
  },
  "item-37": {
    "result": "Cumplido",
    "scope": "VW After Sales, VWCV After Sales",
    "note": "NO APLICABLE AL MERCADO ARGENTINO"
  },
  "item-38": {
    "result": "Cumplido",
    "scope": "VW After Sales, VWCV After Sales",
    "note": "Se evidencia control del proceso Ok."
  },
  "item-39": {
    "result": "Cumplido",
    "scope": "VW After Sales, VW Sales, VWCV After Sales, VWCV Sales",
    "note": "Ok de acuerdo a estándares"
  },
  "item-40": {
    "result": "Cumplido",
    "scope": "VW After Sales, VWCV After Sales",
    "note": "Se evidencia control del proceso ok"
  },
  "item-41": {
    "result": "Cumplido",
    "scope": "VW After Sales, VWCV After Sales",
    "note": "Se evidencia ofrecimiento de movilidad alternariva Ingresan solicitudes de cita por Página Web, app, WA, presencial."
  },
  "item-42": {
    "result": "Cumplido",
    "scope": "VW After Sales, VWCV After Sales",
    "note": "Se evidencia OR completas - OR254436 Amarok AH098GI - OR 254392 Amarok V6 AH139EV - OR 254421 Polo AG864DX"
  },
  "item-43": {
    "result": "Cumplido",
    "scope": "VW After Sales, VWCV After Sales"
  },
  "item-44": {
    "result": "Cumplido",
    "scope": "VW After Sales, VWCV After Sales",
    "note": "Se evidencia control del proceso Ok - OR254400 Taos AG203UK ampliación rechazada firmada ok. - OR254539 Polo Trend AD210AR ampliacion autorizada firmada ok"
  },
  "item-45": {
    "result": "Cumplido",
    "scope": "VW After Sales, VWCV After Sales",
    "note": "Se evidencia control del proceso Ok Se gestiona a través del sistema Tracking. - Campaña 697R Airbag tkt - Campaña 69El airbag tkt - Campaña 66ER espejo Taos"
  },
  "item-46": {
    "result": "Cumplido",
    "scope": "VW After Sales, VWCV After Sales",
    "note": "Se evidencia la utilización de las TM DSP"
  },
  "item-47": {
    "result": "Cumplido",
    "scope": "VW After Sales, VWCV After Sales",
    "note": "- OR 254329 Suran AC946KX - OR 254418 Amarok PKE986"
  },
  "item-48": {
    "result": "Cumplido",
    "scope": "VW After Sales, VWCV After Sales"
  },
  "item-49": {
    "result": "Cumplido",
    "scope": "VW After Sales, VWCV After Sales",
    "note": "Se evidencia proceso de control de calidad Ok. - OR 254543 Taos AG487NM 09/09/2025"
  },
  "item-50": {
    "result": "Cumplido",
    "scope": "VW After Sales, VWCV After Sales",
    "note": "Se evidencia proceso ok. bitácora y documentación de seguros ok - Polo Trend AE118JJ - Amarok V6 AG040LX"
  },
  "item-51": {
    "result": "Cumplido",
    "scope": "VW After Sales, VWCV After Sales",
    "note": "Se evidencia factura de acuerdo a estándares. - OR 254428 FC# 0032-00016645 03-09-2025 Ok"
  },
  "item-52": {
    "result": "Cumplido",
    "scope": "VW After Sales, VWCV After Sales"
  },
  "item-53": {
    "result": "Cumplido",
    "scope": "VW After Sales, VWCV After Sales",
    "note": "Se evidencia control del proceso Ok Control de caducidad Ok"
  },
  "item-54": {
    "result": "Cumplido",
    "scope": "VW After Sales, VWCV After Sales"
  },
  "item-55": {
    "result": "Cumplido",
    "scope": "VW After Sales, VWCV After Sales"
  },
  "item-56": {
    "result": "Cumplido",
    "scope": "VW After Sales, VWCV After Sales",
    "note": "Se evidencia control de stock ok Se realizó inventario 20/10/2025 - 2HH8536539B9 Ubic A73G1 can’t 1 OK - 000915089B Ubic C11A1 Can’t 10 OK - V04011046B Ubic C12B9 can’t 2 OK"
  },
  "item-57": {
    "result": "Cumplido",
    "scope": "VW After Sales, VWCV After Sales"
  },
  "item-58": {
    "result": "Cumplido",
    "scope": "VW After Sales, VWCV After Sales",
    "note": "Se evidencia control del proceso Ok Cantidad objetivo Oct25 = 15 realizado 23 ok"
  },
  "item-59": {
    "result": "Cumplido",
    "scope": "VW After Sales, VWCV After Sales",
    "note": "Se evidencia control sobre el proceso y análisis de causa raíz."
  },
  "item-60": {
    "result": "Cumplido",
    "scope": "VW After Sales, VWCV After Sales",
    "note": "Se evidencian vehículos en servicio con las protecciones de acuerdo a los estándares de la marca"
  },
  "item-61": {
    "result": "Cumplido",
    "scope": "VW After Sales, VWCV After Sales"
  },
  "item-62": {
    "result": "Cumplido",
    "scope": "VW After Sales, VWCV After Sales",
    "note": "Se evidencia mantenimiento de elevadores. - Elevador 12. Cenoa. #EW2.16.1.0002 Nov2024. -Elevador 11. Cenoa #EW2.Nov.2024"
  },
  "item-63": {
    "result": "Cumplido",
    "scope": "VW After Sales, VWCV After Sales",
    "note": "Alineadora de dirección Ok con cotas de Tuguan Actualizadas"
  },
  "item-64": {
    "result": "Cumplido",
    "scope": "VW After Sales, VWCV After Sales"
  },
  "item-65": {
    "result": "Cumplido",
    "scope": "VW After Sales"
  },
  "item-66": {
    "result": "Cumplido",
    "scope": "VW After Sales, VWCV After Sales"
  },
  "item-67": {
    "result": "Cumplido",
    "scope": "VW After Sales, VWCV After Sales"
  },
  "item-68": {
    "result": "Cumplido",
    "scope": "VW After Sales, VWCV After Sales",
    "note": "Se evidencia KIT EXPERTO con cumplimiento del 99.17% + pedidas 2 POC 5007383 y 5023536 + 3 a pedir entre DIC25 y Ene26. Con acuerdo de GZT en Salesforce."
  },
  "item-69": {
    "result": "Cumplido",
    "scope": "VW After Sales, VWCV After Sales",
    "note": "HHEE: - T10430 3B2 Ok - T10477 2A1 Ok - T10383 1D1 Ok"
  },
  "item-70": {
    "result": "Cumplido",
    "scope": "VW After Sales, VWCV After Sales",
    "note": "Se evidencia control del proceso OK Se calibran por METROLOGOS ASOCIADOS - VAG1332 TorquImetro 40-200 // sn 205088087 // #cert 0956-04-25 (12M) OK - VAS6213 Bomba de vacío // sn 12120148 // #cert. 1275-07-24 (24M) OK - VAG1342 Manómetro // sn 837-01 // #cert. 0398-03-24 (24M) OK"
  },
  "item-71": {
    "result": "Cumplido",
    "scope": "VW After Sales, VWCV After Sales",
    "note": "Se evidencia control del proceso ok Todos los equipos estan actualizados software versión 25.1.1 ok"
  },
  "item-72": {
    "result": "Cumplido",
    "scope": "VW After Sales, VWCV After Sales"
  },
  "item-73": {
    "result": "Cumplido",
    "scope": "VW Sales, VWCV Sales"
  },
  "item-74": {
    "result": "Cumplido",
    "scope": "VW Sales, VWCV Sales"
  },
  "item-75": {
    "result": "Cumplido",
    "scope": "VW Sales, VWCV Sales"
  },
  "item-76": {
    "result": "Cumplido",
    "scope": "VW Sales, VWCV Sales",
    "note": "NO APLICABLE AL MERCADO ARGENTINO"
  },
  "item-77": {
    "result": "Cumplido",
    "scope": "VW Sales, VWCV Sales"
  },
  "item-78": {
    "result": "Cumplido",
    "scope": "VW Sales, VWCV Sales"
  },
  "item-79": {
    "result": "Cumplido",
    "scope": "VW Sales, VWCV Sales",
    "note": "Se evidencia control de mantenimiento ok - Taos beige #111972 control ok - Amarok blanca #000690 control ok"
  },
  "item-80": {
    "result": "Cumplido",
    "scope": "VW Sales, VWCV Sales"
  },
  "item-81": {
    "result": "Cumplido",
    "scope": "VW Sales, VWCV Sales",
    "note": "Se evidencian vehículos demo. - Tera AH671WK - Polo Track AG855QI - Amarok V6 AG849NV - Nivus High AH098FU - Taos High AG030NL"
  },
  "item-82": {
    "result": "Cumplido",
    "scope": "VW Sales, VWCV Sales"
  },
  "item-83": {
    "result": "Cumplido",
    "scope": "VW Sales, VWCV Sales",
    "note": "Se evidencia uso de vehículos demo con bitácoras"
  },
  "item-84": {
    "result": "Cumplido",
    "scope": "VW Sales, VWCV Sales"
  },
  "item-85": {
    "result": "Cumplido",
    "scope": "VW Sales, VWCV Sales"
  },
  "item-86": {
    "result": "Cumplido",
    "scope": "VW Sales, VWCV Sales"
  },
  "item-87": {
    "result": "Cumplido",
    "scope": "VW Sales, VWCV Sales"
  },
  "item-88": {
    "result": "Cumplido",
    "scope": "VW Sales, VWCV Sales"
  },
  "item-89": {
    "result": "Cumplido",
    "scope": "VW Sales, VWCV Sales"
  },
  "item-90": {
    "result": "Cumplido",
    "scope": "VW Sales",
    "note": "NO APLICABLE AL MERCADO ARGENTINO"
  },
  "item-91": {
    "result": "Cumplido",
    "scope": "VW Sales",
    "note": "NO APLICABLE AL MERCADO ARGENTINO"
  }
};

export const getJujuyAuditReference = (item: Pick<AuditItem, 'id'>): BrandAuditReference | undefined => REFERENCE_BY_ITEM_ID[item.id];
