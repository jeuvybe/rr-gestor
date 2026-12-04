// Logo RR Tecnologia: o segundo R nasce do bojo do primeiro, e a perna dele é ciano
export const LOGO_VIEWBOX = '0 0 1274.2 1040.2';
export const LOGO_BRANCO = 'M0.0 0.0H416.0A338.2 338.2 0 0 1 602.3 620.4L832.0 1040.2H613.6L414.5 676.4H187.0V1040.2H0ZM187.0 187.5H416.0A150.7 150.7 0 0 1 416.0 488.9H187.0ZM596.8 0.0H936.0A338.2 338.2 0 0 1 974.8 674.2L873.4 488.9H936.0A150.7 150.7 0 0 0 936.0 187.5H768.6A383.5 383.5 0 0 0 596.8 0.0Z';
export const LOGO_CIANO = 'M768.6 488.9H873.4L1175.1 1040.2H957.2L708.7 586.0A383.5 383.5 0 0 0 768.6 488.9Z';

export default function Logo({ className = 'h-8 w-auto', claro }) {
  const cor = claro ? 'fill-white' : 'fill-brand-navy dark:fill-white';
  return (
    <svg viewBox={LOGO_VIEWBOX} className={className} style={{ aspectRatio: '1274.2 / 1040.2' }} aria-label="RR Tecnologia" role="img">
      <path className={cor} fillRule="evenodd" d={LOGO_BRANCO} />
      <path d={LOGO_CIANO} fill="#00B8D9" />
    </svg>
  );
}
