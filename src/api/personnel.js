import http from './http.js'
import * as path from "node:path";

const getPersonnelList = (params) => {
    const path = 'staff/personnel/'
    return http.get(path, params)
}
const getUnits = () => {
    const path = 'staff/unit'
    return http.get(path)
}
const getTeams = () => {
    const path = 'staff/team'
    return http.get(path)
}
const getPositions = () => {
    const path = 'staff/team'
    return http.get(path)
}
const getPositionList = () => {
    const path = 'staff/positions'
    return http.get(path)
}
export default {
    getPersonnelList,
    getUnits,
    getTeams,
    getPositions,
    getPositionList

}