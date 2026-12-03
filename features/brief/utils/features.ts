import { BriefData, FeatureKey, ProjectType } from '../types/type';

/** Orden en el que se pintan, el mismo para cualquier tipo de proyecto. */
export const FEATURE_KEYS: FeatureKey[] = [
  'auth',
  'admin_dashboard',
  'forms_emails',
  'database',
  'integrations',
  'seo',
  'multi_language',
  'deployment',
];

/**
 * Una landing o un sitio de contenido no lleva cuentas, base de datos propia,
 * panel de administracion ni integraciones: ofrecerlas infla el alcance con
 * cosas que ese proyecto no va a tener.
 */
const CONTENT_SITE_FEATURES: FeatureKey[] = [
  'forms_emails',
  'seo',
  'multi_language',
  'deployment',
];

/**
 * Que funcionalidades existen para un tipo de proyecto. Con el tipo sin elegir
 * se muestran todas: todavia no hay nada que restrinja la lista.
 */
export const getAvailableFeatures = (projectType: ProjectType): FeatureKey[] =>
  projectType === 'landing' || projectType === 'website'
    ? FEATURE_KEYS.filter(key => CONTENT_SITE_FEATURES.includes(key))
    : FEATURE_KEYS;

/**
 * Deja formData sin ninguna funcionalidad que su tipo de proyecto no ofrezca.
 *
 * El peso de alcance, la tarjeta de presupuesto, el resumen y el envio leen
 * formData directo, asi que una feature que dejo de aplicar seguiria contando
 * en los cuatro sin aparecer en pantalla. Se poda en el store, que es por donde
 * pasa todo cambio y toda rehidratacion del borrador.
 *
 * Devuelve el mismo objeto cuando no hay nada que quitar, para no invalidar
 * referencias ni disparar renders de balde.
 */
export const pruneUnavailableFeatures = <T extends Pick<BriefData, 'projectType' | 'features'>>(
  formData: T,
): T => {
  const current = formData.features || [];
  const available = getAvailableFeatures(formData.projectType);
  const kept = current.filter(key => available.includes(key));

  return kept.length === current.length ? formData : { ...formData, features: kept };
};
