/**
 * Nome por extenso dos alvos de interação guardados como etiqueta («ibp», «cyp3a4-forte»). Só apresentação: as fichas e o
 * verificador continuam a usar a etiqueta. O que não está no mapa aparece como está escrito, com maiúscula inicial.
 */
const NOMES: Record<string, string> = {
  "aas": "Ácido acetilsalicílico", "acido-acetilsalicilico": "Ácido acetilsalicílico", "acido-fusidico": "Ácido fusídico", "acido-valproico": "Ácido valproico",
  "aine": "Anti-inflamatórios não esteroides (AINE)", "alcool": "Álcool", "aminoglicosideo": "Aminoglicosídeos", "antiacido": "Antiácidos",
  "antiagregante": "Antiagregantes plaquetários", "antiarritmico": "Antiarrítmicos", "anticoagulante": "Anticoagulantes", "anticolinergico": "Anticolinérgicos",
  "anticolinesterasico": "Anticolinesterásicos", "antidepressivo-triciclico": "Antidepressivos tricíclicos", "antidiabetico-hipo": "Antidiabéticos com risco de hipoglicemia",
  "antiepileptico": "Antiepiléticos", "anti-hipertensor": "Anti-hipertensores", "anti-histaminico": "Anti-histamínicos", "antipsicotico": "Antipsicóticos",
  "antiretroviral": "Antirretrovirais", "antitussico": "Antitússicos", "ara": "Antagonistas dos recetores da angiotensina (ARA)", "benzodiazepina": "Benzodiazepinas",
  "betabloqueante": "Betabloqueantes", "bifosfonato": "Bifosfonatos", "bloqueador-alfa": "Bloqueadores alfa", "bloqueador-neuromuscular": "Bloqueadores neuromusculares",
  "bradicardizante": "Fármacos que causam bradicardia", "calcineurina": "Inibidores da calcineurina", "calcio-iv": "Cálcio IV", "carbapenem": "Carbapenemos",
  "catioes": "Catiões polivalentes", "contracetivo": "Contracetivos", "contracetivo-hormonal": "Contracetivos hormonais", "corticoide": "Corticoides",
  "cyp2d6": "Substratos do CYP2D6", "cyp3a4-forte": "Inibidores fortes do CYP3A4", "diuretico": "Diuréticos", "diuretico-ansa": "Diuréticos da ansa", "diuretico-tiazida": "Tiazidas",
  "doac": "Anticoagulantes orais diretos", "estatina": "Estatinas", "estrogenio": "Estrogénios", "fenitoina": "Fenitoína", "gabapentinoide": "Gabapentinoides", "hipericao": "Hipericão",
  "ibp": "Inibidores da bomba de protões (IBP)", "ieca": "Inibidores da enzima de conversão da angiotensina (IECA)", "imao": "Inibidores da monoaminoxidase (IMAO)",
  "imunossupressor": "Imunossupressores", "indutor-forte": "Indutores enzimáticos fortes", "inibidor-anidrase-carbonica": "Inibidores da anidrase carbónica",
  "inibidor-cyp2d6": "Inibidores do CYP2D6", "inibidor-cyp3a4": "Inibidores do CYP3A4", "inibidor-pde5": "Inibidores da PDE5",
  "irsn": "Inibidores da recaptação da serotonina e noradrenalina (IRSN)", "isrs": "Inibidores seletivos da recaptação da serotonina (ISRS)", "k-poupador": "Diuréticos poupadores de potássio",
  "litio": "Lítio", "macrolido": "Macrólidos", "magnesio": "Magnésio", "nefrotoxico": "Fármacos nefrotóxicos", "nitrato": "Nitratos", "opioide": "Opioides", "potassio": "Potássio",
  "progestativo": "Progestativos", "qt": "Fármacos que prolongam o intervalo QT", "quinolona": "Quinolonas", "sedativo": "Sedativos", "serotoninergico": "Fármacos serotoninérgicos",
  "simpaticomimetico": "Simpaticomiméticos", "sulfonilureia": "Sulfonilureias", "tetraciclina": "Tetraciclinas", "triptano": "Triptanos", "vacina-viva": "Vacinas vivas",
};
const um = (s: string): string => Object.hasOwn(NOMES, s.toLowerCase()) ? NOMES[s.toLowerCase()]! : s.charAt(0).toUpperCase() + s.slice(1);
export const nomeAlvo = (alvo: string): string => alvo.split(/,\s*/).filter(Boolean).map(um).join("; ");
