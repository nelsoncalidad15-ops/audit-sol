import type { AuditItem } from '../types/audit';
import type { BrandAuditReference } from './lastBrandAuditReference';

// Fuente: Auditoría al por menor Informe (Selfaudit / Full-Audit) · ID 171225 · AUTOSOL S.R.L. (Jujuy).
// Finalizada el 13 de noviembre de 2026. Co-auditores: Nelson Notario, Camila Morales.
// Resultados: VW After Sales 99% (11/11), VWCV After Sales 93% (10/10), VWCV Sales 100% (5/5), VW Sales 96% (5/5).
// Referencia histórica: no modifica el estado ni las evidencias del checklist actual.
export const JUJUY_SELFAUDIT_2026_DATE = '13/11/2026';

const REFERENCE_BY_ITEM_ID: Record<string, BrandAuditReference> = {
  'item-1': {
    result: 'Cumplido',
    scope: 'VW After Sales, VW Sales, VWCV After Sales, VWCV Sales',
    note: 'Se evidencia gestión del plan de negocios a través de Salesforce.',
  },
  'item-3': {
    result: 'Cumplido',
    scope: 'VW After Sales, VW Sales, VWCV After Sales, VWCV Sales',
    note: 'Se evidencia control del proceso a través de página web.',
  },
  'item-8': {
    result: 'Cumplido',
    scope: 'VW After Sales, VWCV After Sales',
    note: 'Se evidenciaron dos test de taller internos aprobados.',
  },
  'item-10': {
    result: 'Cumplido',
    scope: 'VW After Sales, VW Sales, VWCV After Sales, VWCV Sales',
    note: 'Se evidencia cubierto el puesto de jefe de servicio por José Varela.',
  },
  'item-19': {
    result: 'Cumplido',
    scope: 'VW After Sales, VW Sales, VWCV After Sales, VWCV Sales',
    note: 'Se evidencia control sobre el proceso. Se tomó proveedores al azar y se verificó que está actualizada. Evaluación de proveedores 1 vez/año. Control de calidad sobre subcontratos y contrato marco.',
  },
  'item-20': {
    result: 'Cumplido',
    scope: 'VW After Sales, VW Sales, VWCV After Sales, VWCV Sales',
    note: 'Se evidencia control del proceso.',
  },
  'item-29': {
    result: 'No se ha cumplido (VWCV After Sales); cumplido (VW After Sales)',
    scope: 'VWCV After Sales',
    deviation: 'Se evidenció la presencia de residuos almacenados sin una adecuada separación e identificación.',
    actionId: 'RTA-259962',
    actionStatus: 'Efectividad confirmada',
    dueDate: '26 ene 2027',
    correctiveAction:
      'Causa raíz: Deficiencias en la organización y supervisión del sector de residuos peligrosos, controles insuficientes sobre almacenamiento, orden, limpieza y contención de materiales peligrosos. 1) Implementar controles semanales alternados entre el Jefe de Taller y el Líder de Taller, verificando las condiciones de almacenamiento, separación e identificación de los residuos y la correcta disposición de las bolsas. 2) Comunicar los desvíos detectados mediante el grupo de WhatsApp «Desvíos y Mejoras», permitiendo identificar su origen y gestionar su correspondiente corrección. 3) Registrar los resultados de los controles en el indicador correspondiente del tablero de desempeño, permitiendo evaluar el cumplimiento y la efectividad de las acciones implementadas.',
    responsible: 'Gerente de Servicio',
  },
  'item-30': {
    result: 'No se ha cumplido (VW After Sales, VWCV After Sales); cumplido (VW Sales, VWCV Sales)',
    scope: 'VW After Sales, VWCV After Sales',
    deviation:
      'Durante la inspección se evidenciaron deficiencias en las condiciones generales de orden y limpieza en distintos sectores de taller, así también en la sala de acopio temporal de residuos peligrosos.',
    actionId: 'RTA-259958',
    actionStatus: 'Efectividad confirmada',
    dueDate: '26 ene 2027',
    correctiveAction:
      'Causa raíz: Deficiencias en la ejecución y seguimiento de orden y limpieza. Medidas: Realizar una limpieza del sector, retirar elementos innecesarios y arreglar los elementos con fallas, contenedores. Reforzar rutina de limpieza.',
    responsible: 'Gerente de Servicio',
  },
  'item-42': {
    result: 'No se ha cumplido (VWCV After Sales); cumplido (VW After Sales)',
    scope: 'VWCV After Sales',
    deviation:
      'Se evidencia en una muestra de 20 órdenes de reparación, 5 sin fechas de aceptación o rechazo de ampliación.',
    actionId: 'RTA-259963',
    actionStatus: 'Efectividad confirmada',
    dueDate: '27 ene 2027',
    correctiveAction:
      'Reforzar con los asesores de servicios el correcto registro de las fechas correspondientes a las ampliaciones de trabajos. Dar continuidad a las auditorías aleatorias de procesos realizadas por jefe de servicios, calidad y optimizar su seguimiento mediante una herramienta web de control.',
    responsible: 'Gerente de Servicio',
  },
  'item-57': {
    result: 'No se ha cumplido (VWCV After Sales); cumplido (VW After Sales)',
    scope: 'VWCV After Sales',
    deviation:
      'Durante la inspección del sector repuestos, se identificaron productos líquidos con fechas de vencimiento incorrectamente etiquetadas.',
    actionId: 'RTA-259960',
    actionStatus: 'Efectividad confirmada',
    dueDate: '27 ene 2027',
    correctiveAction:
      'Causa raíz: Error puntual en la transcripción de las fechas de vencimiento durante el etiquetado de los productos. Medida: Rectificar las etiquetas observadas conforme a las fechas reales de vencimiento.',
    responsible: 'Gerente de Repuestos',
  },
  'item-60': {
    result: 'No se ha cumplido (VWCV After Sales); cumplido (VW After Sales)',
    scope: 'VWCV After Sales',
    deviation: 'Se evidencia en el recorrido en taller unidades sin la protección completa.',
    actionId: 'RTA-259959',
    actionStatus: 'Efectividad confirmada',
    dueDate: '2 feb 2027',
    correctiveAction:
      'Causa raíz: Falta de cumplimiento y supervisión en la colocación de los elementos de protección de los vehículos al ingresar al taller. Reforzar con el personal la obligatoriedad de utilizar los elementos de protección.',
    responsible: 'Gerente de Servicio',
  },
  'item-79': {
    result: 'No se ha cumplido (VW Sales); cumplido (VWCV Sales)',
    scope: 'VW Sales',
    deviation:
      'Se evidencia durante la verificación de unidades exhibidas alfombras colocadas de forma invertida, presencia de plásticos y restos de papel en el interior de los vehículos.',
    actionId: 'RTA-259964',
    actionStatus: 'Efectividad confirmada',
    dueDate: '2 feb 2027',
    correctiveAction:
      'Asegurar su correcto acondicionamiento, orden y limpieza de todas las unidades de salón. Reforzar las pautas de trabajo con el equipo de Preentrega y realizar verificaciones periódicas para evitar la recurrencia del desvío.',
    responsible: 'Gerente de Servicio',
  },
  'item-84': {
    result: 'No se ha cumplido (VW Sales); cumplido (VWCV Sales)',
    scope: 'VW Sales',
    note: 'Al momento de auditoría, la carpeta de responsabilidad de uso de test drive se encuentra desactualizada.',
    deviation: 'Se evidencia registro desactualizado en bitácora de test drive y registro de responsabilidad.',
    actionId: 'RTA-259961',
    actionStatus: 'Efectividad confirmada',
    dueDate: '3 feb 2027',
    correctiveAction:
      'Causa raíz: Deficiencias en la actualización, registro y seguimiento de la información correspondiente a los vehículos de demostración y pruebas de conducción. Medidas: Actualizar el listado de vehículos de demostración y reforzar la utilización de la bitácora digital existente, facilitando su acceso mediante códigos QR. Reforzar con el equipo de Ventas las pautas de utilización de las unidades y los requisitos documentales correspondientes. Realizar controles periódicos de los registros, complementando la información con los registros del personal de Seguridad.',
    responsible: 'Gerente de Ventas',
  },
};

export const getJujuySelfAudit2026Reference = (
  item: Pick<AuditItem, 'id'>
): BrandAuditReference | undefined => REFERENCE_BY_ITEM_ID[item.id];
