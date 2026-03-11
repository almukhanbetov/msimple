const API = "http://api.smart24.kz"

export async function getDevices() {
  const response = await fetch(`${API}/report/devices`)

  if (!response.ok) {
    throw new Error(`API error: ${response.status}`)
  }

  return response.json()
}
export async function getFinance(){

  const response = await fetch(`${API}/report/finance`)

  if(!response.ok){
    throw new Error(`API error: ${response.status}`)
  }

  return response.json()
}

export async function getPayments(){

  const response = await fetch(`${API}/report/payments`)

  if(!response.ok){
    throw new Error(`API error: ${response.status}`)
  }

  return response.json()
}  