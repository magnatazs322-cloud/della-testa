export const clinic = {
  name: "Clínica Della Testa",
  address: "R. São João da Boa Vista, 290, Jardim dos Estados, Poços de Caldas, MG, 37701-054",
  // Informe o número oficial com código do país e DDD, somente números.
  // Exemplo de formato: 5535999999999
  whatsappNumber: "",
  instagramUrl: "",
};

export function whatsappLink(message: string) {
  const number = clinic.whatsappNumber.replace(/\D/g, "");
  const text = encodeURIComponent(message);
  return number
    ? `https://wa.me/${number}?text=${text}`
    : `https://wa.me/?text=${text}`;
}