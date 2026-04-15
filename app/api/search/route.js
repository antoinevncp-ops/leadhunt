export async function GET(request) {
  const { searchParams } = new URL(request.url)
  const query = searchParams.get('query')

  const googleResponse = await fetch('https://places.googleapis.com/v1/places:searchText', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Goog-Api-Key': process.env.GOOGLE_API_KEY || 'AIzaSyAWyMm6FmujmDEXPfPDMMFbPBkI1nS1nlY',
      'X-Goog-FieldMask': 'places.displayName,places.formattedAddress,places.rating,places.nationalPhoneNumber,places.websiteUri'
    },
    body: JSON.stringify({ textQuery: query })
  })

  const googleData = await googleResponse.json()
  const places = googleData.places || []

  const enriched = await Promise.all(places.slice(0, 5).map(async (place) => {
    if (!place.displayName?.text) return place
    try {
      const pappersResponse = await fetch(
        `https://api.pappers.fr/v2/suggestions?q=${encodeURIComponent(place.displayName.text)}&cibles=nom_entreprise&api_token=751ed2e51039abef423141c7f15cb19f2b024ef75b6ac349`
      )
      const pappersData = await pappersResponse.json()
      const match = pappersData.resultats_nom_entreprise?.[0]
      return {
        ...place,
        siren: match?.siren || null,
        dirigeant: match?.dirigeants?.[0] ? `${match.dirigeants[0].prenom} ${match.dirigean