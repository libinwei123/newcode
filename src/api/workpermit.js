import http from './http.js'

const addworkpermit = (data) => {
    const path = '/workpermit/add/'
    return http.post(path, data)
}
const encrypttoken = (data) => {
    const path = '/secret/fernetencrypt/'
    return http.post(path, data)
}
const fernetdecrypt = (data) => {
    const path = '/secret/fernetdecrypt/'
    return http.post(path, data)
}
const putworkpermitimage = (data, token) => {
    const path = '/workpermit/uploadimage/'
    return http.post(path, data, {
        headers: {
            "Authorization": "JWT " + token,
        }
    })
}
export default {
    addworkpermit, encrypttoken, fernetdecrypt, putworkpermitimage
}