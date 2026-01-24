import api from './axios'

export const testCarreras = async () => {
  const res = await api.get('/carreras')
  console.log(res.data)
}
