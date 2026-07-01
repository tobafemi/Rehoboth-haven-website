export const contactInfo = {
  phone: '07470 011783',
  email: 'info@rehobothaven.com',
  address: {
    street: 'Academy Drive',
    city: 'Gillingham',
    county: 'Kent',
    postcode: 'ME7 3EG',
  },
  officeHours: {
    weekdays: '9:00 AM - 5:00 PM',
    weekends: '10:00 AM - 4:00 PM',
  },
} as const

export function phoneTelLink(phone = contactInfo.phone): string {
  return phone.replace(/\s/g, '')
}

export function formatFullAddress(): string {
  const { street, city, county, postcode } = contactInfo.address
  return `${street}, ${city}, ${county} ${postcode}`
}

export function formatFooterAddress(): string {
  const { street, postcode, city } = contactInfo.address
  return `${street}, ${postcode}, ${city}`
}
