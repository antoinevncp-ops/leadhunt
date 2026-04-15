export async function GET(request) {
  const { searchParams } = new URL(request.url)
  const query = searchParams.get('query')

  const response = await fetch('https://places.googleapis.com/v1/places:searchText', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Goog-Api-Key': 'AIzaSyAWyMm6FmujmDEXPfPDMMFbPBkI1nS1nlY',
      'X-Goog-FieldMask': 'places.displayName,places.formattedAddress,places.rating,places.nationalPhoneNumber,places.websiteUri'
    },
    body: JSON.stringify({ textQuery: query })
  })

  const data = await response.json()
  return Response.json(data)
}