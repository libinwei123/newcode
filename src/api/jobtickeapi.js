import http from './http.js'
import * as path from "node:path";


const jobtype = () => {
    const path = 'sitepulse/ticket-types'
    return http.get(path)
}
const createJobTicket = (data) => {
    const path = 'sitepulse/job-tickets/'
    return http.post(path, data)
}
const createextension = (url, data) => {
    const path = "sitepulse/" + url + "/";
    return http.post(path, data)
}
const jobsitelist = (params) => {
    const path = 'sitepulse/job-tickets'
    return http.get(path, params)
}
export default {
    jobtype,
    createJobTicket,
    createextension, jobsitelist
}