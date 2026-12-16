import type { AuditItem } from '../types/audit';
import type { BrandAuditReference } from './lastBrandAuditReference';

// Fuente: Auditoría al por menor Informe (Full-Audit / Country Audit) · ID 126150 · AUTOSOL S.R.L. (Jujuy).
// Finalizada el 15 de diciembre de 2026. Auditor: Angel Vicente (VW Argentina).
// Resultados: VW After Sales 99% (11/11), VWCV After Sales 99% (10/10), VWCV Sales 98% (5/5), VW Sales 98% (5/5).
// Referencia histórica: no modifica el estado ni las evidencias del checklist actual.
export const JUJUY_AUDIT_2026_DATE = '15/12/2026';

const REFERENCE_BY_ITEM_ID: Record<string, BrandAuditReference> = {
  'item-1': {
    result: 'Cumplido',
    scope: 'VW After Sales, VW Sales, VWCV After Sales, VWCV Sales',
    note: 'Se evidencia BP en Salesforce ok.',
  },
  'item-2': {
    result: 'Cumplido',
    scope: 'VW After Sales, VW Sales, VWCV After Sales, VWCV Sales',
    note: '- MP: OK - FP: OK - PI: OK - Riesgos: PV 30 riesgos. Ok se monitorea la efectividad de las medidas. - REUNION QM: OK Cada 3 meses - AUDIT INTERNA: OK 13/11/2026 - GESTIÓN DOCUMENTAL: OK - OBJ.PV Y VTS: OK',
  },
  'item-3': {
    result: 'Cumplido',
    scope: 'VW After Sales, VW Sales, VWCV After Sales, VWCV Sales',
    note: 'Se evidencia control y monitoreo de objetivos ok.',
  },
  'item-4': {
    result: 'Cumplido',
    scope: 'VW After Sales, VW Sales, VWCV After Sales, VWCV Sales',
    note: 'Se evidencia control sobre el proceso OK. - CEM: Target 4,80 Realizado 4,85 4Q/26 - Encuesta Interna: Target 75% Realizado 47,62% efectiva. Duplicados 8,7%, n/e 15,5%.',
  },
  'item-5': {
    result: 'Cumplido',
    scope: 'VW After Sales, VW Sales, VWCV After Sales, VWCV Sales',
    note: 'NO APLICABLE AL MERCADO ARGENTINO',
  },
  'item-6': {
    result: 'Cumplido',
    scope: 'VW After Sales, VW Sales, VWCV After Sales, VWCV Sales',
    note: 'NO APLICABLE AL MERCADO ARGENTINO',
  },
  'item-7': {
    result: 'Cumplido',
    scope: 'VW After Sales, VW Sales, VWCV After Sales, VWCV Sales',
    note: 'NO APLICABLE AL MERCADO ARGENTINO',
  },
  'item-8': {
    result: 'Cumplido',
    scope: 'VW After Sales, VWCV After Sales',
    note: '- TDT VWA: Realizado 16/10/26 // Adm.: 109%/85%. OK // Tec.: 105/90 OK - TDT INTERNO: Realizado 02/11/26 // Adm.: 111%/85%. OK // Tec.: 105/105 OK',
  },
  'item-9': {
    result: 'Cumplido',
    scope: 'VW Sales',
    note: 'Ok aprobado 25/11/2026.',
  },
  'item-10': {
    result: 'Cumplido',
    scope: 'VW After Sales, VW Sales, VWCV After Sales, VWCV Sales',
    note: '- Auditoría VWA: Se evidencia gestión sobre los hallazgos observados.',
  },
  'item-11': {
    result: 'Cumplido',
    scope: 'VW After Sales, VW Sales, VWCV After Sales, VWCV Sales',
    note: '- Organigrama OK - DP: OK. Se observa la descripción del alcance de la “autoridad”.',
  },
  'item-12': {
    result: 'Cumplido',
    scope: 'VW After Sales, VWCV After Sales',
    note: 'Se evidencian datos actualizados en Konviva.',
  },
  'item-13': {
    result: 'Cumplido',
    scope: 'VW After Sales, VWCV After Sales',
    note: 'Se deben cumplimentar las cualificaciones de las siguientes figuras: - AS: Tatiana Moreno (07/2026) - RAD: Nelson Notario (11/2026) - Gte.Serv: Antonio Mogro (12/2026).',
  },
  'item-14': {
    result: 'Cumplido',
    scope: 'VW Sales, VWCV Sales',
    note: 'Se evidencian datos actualizados en Konviva.',
  },
  'item-16': {
    result: 'Cumplido',
    scope: 'VW After Sales, VW Sales, VWCV After Sales, VWCV Sales',
    note: 'Se evidencia el puesto de referente de Integridad OK. Actual: Gte. Legales.',
  },
  'item-17': {
    result: 'Cumplido',
    scope: 'VW After Sales, VW Sales, VWCV After Sales, VWCV Sales',
    note: 'Se evidencia tratamiento frente a funcionarios públicos: manual para cumplimiento de la política ABAC (GCMLEG01), procedimiento interno en materia de compliance Autosol (ASPCAL05), Código de ética y normas de convivencia (GCNLEG01).',
  },
  'item-18': {
    result: 'Cumplido',
    scope: 'VW After Sales, VW Sales, VWCV After Sales, VWCV Sales',
    note: 'Se evidencia canales de contactos para realizar denuncias ok. Política ABAC Antisoborno y anticorrupción (GC-PO-LEG-01).',
  },
  'item-19': {
    result: 'Cumplido',
    scope: 'VW After Sales, VW Sales, VWCV After Sales, VWCV Sales',
    note: '- Se evidencia control sobre el proceso. Lista de proveedores actualizada OK. - Evaluación de proveedores 1 vez/año OK. - Se evidencia control de calidad sobre sub-contratos OK. - Contrato Marco: ECOAXION OK.',
  },
  'item-20': {
    result: 'Cumplido',
    scope: 'VW After Sales, VW Sales, VWCV After Sales, VWCV Sales',
    note: 'Se evidencia control de calidad sobre trabajo de tercero, CIEL S.A.',
  },
  'item-21': {
    result: 'Cumplido',
    scope: 'VW Sales, VWCV Sales',
    note: '- Leads process: Se evidencia control sobre el proceso a través de Salesforce. - Tasa de Contacto: 100% - Tasa de Conversión: 5,5% - Tiempo laboral: 0,6min (target <30min.) ok - Leads sin respuesta: 0.',
  },
  'item-22': {
    result: 'Cumplido',
    scope: 'VW After Sales, VW Sales, VWCV After Sales, VWCV Sales',
    note: 'Tasa de contacto 100% ok.',
  },
  'item-23': {
    result: 'Cumplido',
    scope: 'VW After Sales, VW Sales, VWCV After Sales, VWCV Sales',
    note: 'Se evidencia procesamiento a través de Salesforce.',
  },
  'item-24': {
    result: 'Cumplido',
    scope: 'VW After Sales, VW Sales, VWCV After Sales, VWCV Sales',
    note: 'No se evidencian Hot Alert sin atención.',
  },
  'item-25': {
    result: 'Cumplido',
    scope: 'VW After Sales, VW Sales, VWCV After Sales, VWCV Sales',
    note: 'Se evidencia control sobre el proceso a través de Quality. Procedimiento: Política de quejas y reclamos (GC-PO-CAL-03). - Primer contacto Ok (<24hs) - Contacto de seguimiento: Ok (<48hs).',
  },
  'item-26': {
    result: 'Cumplido',
    scope: 'VW After Sales, VW Sales, VWCV After Sales, VWCV Sales',
    note: 'Se evidencia contacto de seguimiento ok.',
  },
  'item-28': {
    result: 'Cumplido',
    scope: 'VW After Sales, VW Sales, VWCV After Sales, VWCV Sales',
    note: 'Se evidencia campañas de mkt en Radio, TV (canal 7), redes Meta Ads, email mkt. Monitoreo de métricas y eficacia de las mismas. Página web de acuerdo a estándares de marca.',
  },
  'item-29': {
    result: 'Cumplido',
    scope: 'VW After Sales, VWCV After Sales',
    note: 'Se evidencia la gestión de residuos ok. Gestión General de residuos (GCPMED15). Se verifica empresa ECOAXION. Manifiesto # 18025 04/11/2026 // Y8 1200lts. Certificado de disposición final # 5213 // 13/11/2026 ECOAXION.',
  },
  'item-31': {
    result: 'Cumplido',
    scope: 'VW After Sales, VW Sales, VWCV After Sales, VWCV Sales',
    note: 'Aplicación del punto a partir del 01/2027.',
  },
  'item-32': {
    result: 'Cumplido',
    scope: 'VW After Sales, VW Sales, VWCV After Sales, VWCV Sales',
    note: 'Aplicación del punto a partir del 01/2027.',
  },
  'item-34': {
    result: 'Cumplido',
    scope: 'VW After Sales, VWCV After Sales',
    note: 'Aplicación del punto a partir del 01/2027.',
  },
  'item-35': {
    result: 'Cumplido',
    scope: 'VW After Sales, VWCV After Sales',
    note: 'Aplicación del punto a partir del 01/2027.',
  },
  'item-36': {
    result: 'Cumplido',
    scope: 'VW After Sales, VWCV After Sales',
    note: 'Aplicación del punto a partir del 01/2027.',
  },
  'item-37': {
    result: 'Cumplido',
    scope: 'VW After Sales, VWCV After Sales',
    note: 'Aplicación del punto a partir del 01/2027.',
  },
  'item-40': {
    result: 'Cumplido',
    scope: 'VW After Sales, VWCV After Sales',
    note: 'Se evidencia interacción con planificación de taller ok.',
  },
  'item-41': {
    result: 'Cumplido',
    scope: 'VW After Sales, VWCV After Sales',
    note: 'Se evidencia control sobre el proceso de agendamiento de citas ok (sistema SIAC). Las citas ingresan por canales digitales WA, mail, tel y en forma personal.',
  },
  'item-42': {
    result: 'Cumplido',
    scope: 'VW After Sales, VWCV After Sales',
    note: 'Se evidencian OR completas ok: - OR 265931 Suran 09/12/26 - OR 265973 Amarok 10/12/26.',
  },
  'item-44': {
    result: 'Cumplido',
    scope: 'VW After Sales, VWCV After Sales',
    note: 'Se evidencian OR con ampliaciones y autorizaciones ok: - OR 265963 Amarok 10/12/26 - OR 266020 Amarok 11/12/26.',
  },
  'item-45': {
    result: 'Cumplido',
    scope: 'VW After Sales, VWCV After Sales',
    note: '- Se evidencia control sobre el proceso de campañas a través del sistema Tracking OK. - Falta de Gestión: sistema recall2 Ok. - Se chequean campañas OK: 46BP Palanca Freno de Mano, 90BN Act. Software del cuadro de instrumentos, 69HT airbag TKT.',
  },
  'item-46': {
    result: 'Cumplido',
    scope: 'VW After Sales, VWCV After Sales',
    note: 'Se evidencia uso de TM de ELSA Ok: - OR 265827 Amarok 03/12/26 - OR 265986 Amarok 10/12/26.',
  },
  'item-47': {
    result: 'Cumplido',
    scope: 'VW After Sales, VWCV After Sales',
    note: 'Se evidencia control de comprobación lista de reparaciones Ok: - OR 266043 Polo 14/12/26 - OR 266007 Gol Trend 11/12/26.',
  },
  'item-48': {
    result: 'Cumplido',
    scope: 'VW After Sales, VWCV After Sales',
    note: 'Se evidencia personal de control ok.',
  },
  'item-49': {
    result: 'Cumplido',
    scope: 'VW After Sales, VWCV After Sales',
    note: 'Se evidencia control sobre los trabajos: - OR 264730 Amarok 21/10/26 / CyP Ciel SA subcontrato ok.',
  },
  'item-50': {
    result: 'Cumplido',
    scope: 'VW After Sales, VWCV After Sales',
    note: 'Se evidencia programa de vehículo sustituto: - Polo AE118JJ - Amarok V6 AG040EX.',
  },
  'item-51': {
    result: 'Cumplido',
    scope: 'VW After Sales, VWCV After Sales',
    note: 'Se evidencian OR con Facturas completas y comprensibles: - OR 265928 Amarok 09/12/26 // Fact# 0032-00020088 09/12/26 - OR 266051 Saveiro 14/12/26 // Fact# 0032-00020139 15/12/26.',
  },
  'item-55': {
    result: 'Cumplido',
    scope: 'VW After Sales, VWCV After Sales',
    note: 'Se evidencian ubicaciones unívocas ok.',
  },
  'item-56': {
    result: 'Cumplido',
    scope: 'VW After Sales, VWCV After Sales',
    note: 'Se evidencia control del proceso de recambios OK: - V04011052 cant 8 ubic A88C1 ok - 2QB915089H cant 4 ubic C11A3 ok - B000750M3 cant 27 ubic A41E1 ok.',
  },
  'item-57': {
    result: 'Cumplido',
    scope: 'VW After Sales, VWCV After Sales',
    note: 'Se evidencia control de caducidad ok.',
  },
  'item-58': {
    result: 'Cumplido',
    scope: 'VW After Sales, VWCV After Sales',
    note: 'Se evidencia control del proceso, objetivo y carga en MSQP. Nov26 obj. 15 // realizado 30.',
  },
  'item-59': {
    result: 'Cumplido',
    scope: 'VW After Sales, VWCV After Sales',
    note: 'Se evidencia la continuidad en la carga y cumplimiento correcto.',
  },
  'item-60': {
    result: 'No se ha cumplido (2 desvíos abiertos)',
    scope: 'VW After Sales, VWCV After Sales',
    note: 'Protección de bienes, cliente: Se evidencia falta de protección interior en uno de los vehículos en Servicio (alfombra lado conductor). Recambios extraídos: se evidencia repuestos nuevos/usados en el interior de uno de los vehículos en Servicio.',
    deviation:
      '1) Recambios extraídos (RTA-263973): se evidencia repuestos nuevos/usados en el interior de uno de los vehículos en Servicio. 2) Protección de bienes del cliente (RTA-263974): se evidencia falta de protección interior en uno de los vehículos en Servicio (alfombra lado conductor).',
    actionId: 'RTA-263973 · RTA-263974',
    actionStatus: 'Abierto',
    dueDate: '8 mar 2027',
    correctiveAction:
      'El socio debe realizar y documentar el análisis de causa raíz (RCA) y definir las acciones correctivas (CA) correspondientes en el portal GAMS después de la auditoría para ambos hallazgos (RTA-263973 y RTA-263974).',
    responsible: 'RAD Responsable de Calidad',
  },
  'item-63': {
    result: 'Cumplido',
    scope: 'VW After Sales, VWCV After Sales',
    note: 'Se evidencian elevadores de acuerdo a estándares de marca y sus mantenimientos preventivos correspondientes: - EL-02B Maquinparts ns 2944 / cert#61 13/11/26 - EL-07 Maquinparts ns 27465 / cert#56 13/11/26.',
  },
  'item-64': {
    result: 'Cumplido',
    scope: 'VW After Sales, VWCV After Sales',
    note: 'Aplicación del punto a partir del 01/2027.',
  },
  'item-65': {
    result: 'Cumplido',
    scope: 'VW After Sales',
    note: 'Aplicación del punto a partir del 01/2027.',
  },
  'item-66': {
    result: 'Cumplido',
    scope: 'VW After Sales, VWCV After Sales',
    note: 'Se evidencia disponibilidad y equipamiento de taller 100%. OK operativo.',
  },
  'item-68': {
    result: 'Cumplido',
    scope: 'VW After Sales, VWCV After Sales',
    note: 'Se evidencia kit experto completo 100%. Las HHEE verificadas se corresponden con las muestras para calibración.',
  },
  'item-69': {
    result: 'Cumplido',
    scope: 'VW After Sales, VWCV After Sales',
    note: 'Se evidencia estado operativo.',
  },
  'item-70': {
    result: 'Cumplido',
    scope: 'VW After Sales, VWCV After Sales',
    note: 'Se evidencia que todas las HHEE están calibradas de acuerdo a los estándares (METROLOGOS / FERRINOR / MIDTRONICS): - Calibre vernier ESSEX cert# 1343-06-26 (10/06/26) ubic mod9B ok - Vacuómetro VAS6721 sn 230224/01 cert# 0837-04-25 (07/04/25) ubic mod5A ok - Micrómetro VAS6071 sn 051121/08 cert# 2258-09-25 (11/09/25) ubic MOD2B1 ok.',
  },
  'item-71': {
    result: 'Cumplido',
    scope: 'VW After Sales, VWCV After Sales',
    note: 'Se evidencia software actualizado ok: - 9 VAS 6150 - software versión 27.0.0.',
  },
  'item-72': {
    result: 'Cumplido',
    scope: 'VW After Sales, VWCV After Sales',
    note: 'Se evidencia conexión con sistemas de VW ok.',
  },
  'item-76': {
    result: 'Cumplido',
    scope: 'VW Sales, VWCV Sales',
    note: 'Aplicación del punto a partir del 01/2027.',
  },
  'item-79': {
    result: 'No se ha cumplido',
    scope: 'VW Sales, VWCV Sales',
    note: 'Se evidencia estado de los vehículos. Accesorios: falta de accesorios en uno de los vehículos en exhibición (Taos). Información y precios: falta de precio de accesorios en el banner de uno de los vehículos (Amarok).',
    deviation:
      'Accesorios: se evidencia la falta de accesorios en uno de los vehículos en exhibición (Taos). Información y precios: se evidencia falta de precio de accesorios en el banner de uno de los vehículos (Amarok).',
    actionId: 'RTA-263975',
    actionStatus: 'Abierto',
    dueDate: '8 mar 2027',
    correctiveAction:
      'El socio debe realizar y documentar el análisis de causa raíz (RCA) y definir las acciones correctivas (CA) correspondientes en el portal GAMS después de la auditoría.',
    responsible: 'RAD Responsable de Calidad',
  },
  'item-80': {
    result: 'Cumplido',
    scope: 'VW Sales, VWCV Sales',
    note: 'Se observa control del proceso de mantenimiento de vehículos de acuerdo a estándares: - OR 265331 Taos High VIN047800 - OR 263711 Saveiro VIN009932.',
  },
  'item-83': {
    result: 'Cumplido',
    scope: 'VW Sales, VWCV Sales',
    note: 'Se evidencia uso para prueba de conducción.',
  },
  'item-84': {
    result: 'Cumplido',
    scope: 'VW Sales, VWCV Sales',
    note: 'Se evidencia bitácora de uso de prueba de conducción.',
  },
  'item-90': {
    result: 'Cumplido',
    scope: 'VW Sales',
    note: 'Aplicación del punto a partir del 01/2027.',
  },
  'item-91': {
    result: 'Cumplido',
    scope: 'VW Sales',
    note: 'Aplicación del punto a partir del 01/2027.',
  },
};

export const getJujuyAudit2026Reference = (
  item: Pick<AuditItem, 'id'>
): BrandAuditReference | undefined => REFERENCE_BY_ITEM_ID[item.id];
