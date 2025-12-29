
import { Country, Provider } from './types';

export const COUNTRIES: Country[] = [
  { code: 'US', name: 'United States', currency: 'USD', flag: '🇺🇸' },
  { code: 'MX', name: 'Mexico', currency: 'MXN', flag: '🇲🇽' },
  { code: 'CO', name: 'Colombia', currency: 'COP', flag: '🇨🇴' },
  { code: 'DO', name: 'Dominican Republic', currency: 'DOP', flag: '🇩🇴' },
  { code: 'GT', name: 'Guatemala', currency: 'GTQ', flag: '🇬🇹' },
  { code: 'HN', name: 'Honduras', currency: 'HNL', flag: '🇭🇳' },
  { code: 'SV', name: 'El Salvador', currency: 'USD', flag: '🇸🇻' },
  { code: 'PE', name: 'Peru', currency: 'PEN', flag: '🇵🇪' },
  { code: 'BR', name: 'Brazil', currency: 'BRL', flag: '🇧🇷' },
  { code: 'EC', name: 'Ecuador', currency: 'USD', flag: '🇪🇨' },
  { code: 'AR', name: 'Argentina', currency: 'ARS', flag: '🇦🇷' },
  { code: 'CL', name: 'Chile', currency: 'CLP', flag: '🇨🇱' },
  { code: 'NI', name: 'Nicaragua', currency: 'NIO', flag: '🇳🇮' },
  { code: 'CR', name: 'Costa Rica', currency: 'CRC', flag: '🇨🇷' },
  { code: 'PA', name: 'Panama', currency: 'PAB', flag: '🇵🇦' },
  { code: 'BO', name: 'Bolivia', currency: 'BOB', flag: '🇧🇴' },
  { code: 'PY', name: 'Paraguay', currency: 'PYG', flag: '🇵🇾' },
  { code: 'UY', name: 'Uruguay', currency: 'UYU', flag: '🇺🇾' },
];

export const PROVIDERS: Provider[] = [
  { id: 'wise', name: 'Wise', logo: 'https://wise.com/favicon.ico', affiliateUrl: 'https://wise.com' },
  { id: 'remitly', name: 'Remitly', logo: 'https://www.remitly.com/favicon.ico', affiliateUrl: 'https://remitly.com' },
  { id: 'western-union', name: 'Western Union', logo: 'https://www.westernunion.com/favicon.ico', affiliateUrl: 'https://westernunion.com' },
  { id: 'moneygram', name: 'MoneyGram', logo: 'https://www.moneygram.com/favicon.ico', affiliateUrl: 'https://moneygram.com' },
  { id: 'xoom', name: 'Xoom', logo: 'https://www.xoom.com/favicon.ico', affiliateUrl: 'https://xoom.com' },
  { id: 'ria', name: 'Ria Money Transfer', logo: 'https://www.riamoneytransfer.com/favicon.ico', affiliateUrl: 'https://riamoneytransfer.com' },
];

export const TRANSLATIONS = {
  en: {
    heroTitle: "Find the cheapest way to send money to Latin America.",
    heroSubtitle: "Real-time comparison of transfer fees and exchange rates for remittances from the USA to Latin America.",
    compare: "Compare",
    from: "From",
    to: "To",
    amount: "Send Amount",
    cheapest: "Cheapest",
    fastest: "Fastest",
    bestValue: "Best Value",
    recipientGets: "Recipient gets",
    fee: "Fee",
    exchangeRate: "Exchange Rate",
    delivery: "Delivery",
    sendWith: "Send with",
    disclaimer: "Kuanto is a comparison platform focused on the USA-Latin America corridor. We are not a money transmitter. Rates shown are estimates.",
    redirecting: "Redirecting to provider...",
    confirmRedirect: "You are being redirected to our partner to complete your transaction.",
    wait: "Fetching latest Latin America market rates...",
    legal: "© 2026 Kuanto. All rights reserved."
  },
  es: {
    heroTitle: "La forma más barata de enviar a Latinoamérica.",
    heroSubtitle: "Comparación en tiempo real de tarifas y tipos de cambio para remesas desde USA hacia Latinoamérica.",
    compare: "Comparar",
    from: "Desde",
    to: "Hacia",
    amount: "Cantidad a enviar",
    cheapest: "Más barato",
    fastest: "Más rápido",
    bestValue: "Mejor Valor",
    recipientGets: "El destinatario recibe",
    fee: "Comisión",
    exchangeRate: "Tipo de cambio",
    delivery: "Entrega",
    sendWith: "Enviar con",
    disclaimer: "Kuanto es una plataforma de comparación enfocada en el corredor USA-Latinoamérica. No somos una transmisora de dinero.",
    redirecting: "Redirigiendo al proveedor...",
    confirmRedirect: "Estás siendo redirigido a nuestro socio para completar tu transacción.",
    wait: "Obteniendo tasas del mercado latinoamericano...",
    legal: "© 2026 Kuanto. Todos los derechos reservados."
  }
};
