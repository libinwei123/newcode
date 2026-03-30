import http from './http.js'

const getAllStation = () => {
    const path = "/staff/station"
    return http.get(path)
}
const AddStation = (data) => {
    const path = "/staff/station"
    return http.post(path, data)
}
const getAllDepartment = () => {
    const path = '/staff/unit'
    return http.get(path)
}
const getAllEmployee = () => {
    const path = 'staff/staff'
    return http.get(path)
}
const deleteEmployee = (id) => {
    const path = '/staff/staff?id=' + id
    return http.delete(path)
}
// const Deletelrole = (id) => {
//     const path = 'role/delete?id=' + id
//     return http.delete(path)
// }
const downloadfile = (file_name) => {
    const path = "staff/downloadfile"
    return http.get(path, {
        params: file_name,    // 添加查询参数
        responseType: 'blob'   // 处理文件下载
    });
}
const submitEmployeeInfo = (form) => {
    const path = '/staff/personnel/'
    return http.post(path, form)
}
const addstaff = (data) => {
    const path = 'staff/staff/'
    return http.post(path, data)
}

const getResponsibilitylist = () => {
    const path = 'staff/responsibility'
    return http.get(path)
}
const putResponsibility = (data) => {
    const path = 'staff/responsibility'
    return http.put(path, {data})
}
const addReviseResponsibility = (data) => {
    const path = 'staff/responsibility'
    return http.post(path, data)
}
const addUnit = (data) => {
    const path = 'staff/unit'
    return http.post(path, data)
}
const addTeam = (data) => {
    const path = 'staff/team'
    return http.post(path, data)
}
const getTeam = () => {
    const path = 'staff/team'
    return http.get(path)
}
const staffSearch = (params) => {
    const path = 'staff/staff?unit=' + params.unit + '&name=' + params.name + '&id_card_number=' + params.id_card_number;
    return http.get(path)
}
const mobile = (params) => {
    const path = 'staff/mobile?' + params;
    return http.get(path)
}
const addrewards = (data) => {
    const path = 'staff/addrewards'
    return http.post(path, data)
}
const addviolations = (data) => {
    const path = 'staff/addviolations'
    return http.post(path, data)
}
const addeducation = (data) => {
    const path = 'staff/addeducationre'
    return http.post(path, data)
}
const getviolationstype = () => {
    const path = 'staff/violationstype'
    return http.get(path)
}
const exportstaff = (pks) => {
    const path = 'staff/exportstaff'
    return http.downloadFile(path, {"pks": JSON.stringify(pks)})
}
const bdownload = () => {
    const path = 'staff/bdownload'
    return http.downloadFile(path)
}
const batchmanuals = () => {
    const path = 'staff/batchmanuals'
    return http.downloadFile(path)
}
const gethome = () => {
    const path = "home/home"
    return http.get(path)
}
const staff_number = () => {
    const path = 'home/staff'
    return http.get(path)
}
const DeleteStation = (id) => {
    const path = `staff/station/${id}/`;  // 使用路径传递id
    return http.delete(path);
}
const getConstructionArea = () => {
    const path = 'auth/construction-areas'
    return http.get(path)
}
const addConstructionArea = (data) => {
    const path = 'auth/construction-areas/'
    return http.post(path, data)
}
const updateConstructionArea = (id, data) => {
    const path = 'auth/construction-areas/' + id
    return http.put(path, data)
}
const deleteConstructionArea = (id) => {
    const path = 'auth/construction-areas/' + id
    return http.delete(path)
}

// const putResponsibility = (data) => {
//     const path = 'staff/responsibility'
//     return http.put(path, {data})
// }
const getPositionList = () => {
    const path = 'staff/positions'
    return http.get(path)
}
const createPosition = (data) => {
    const path = 'staff/positions/'
    return http.post(path, data)
}
const updatePosition = (id, data) => {
    const path = `staff/positions/${id}/`
    return http.put(path, data)
}
const deletePosition = (id) => {
    const path = `staff/positions/${id}/`
    return http.delete(path)
}
export default {
    getPositionList,
    createPosition,
    updatePosition,
    deletePosition,
    getAllStation,
    getAllDepartment,
    getAllEmployee,
    downloadfile,
    addstaff,
    getResponsibilitylist,
    putResponsibility,
    addReviseResponsibility,
    getTeam,
    addUnit,
    staffSearch,
    mobile,
    addrewards,
    getviolationstype,
    addviolations,
    addeducation,
    exportstaff,
    bdownload,
    batchmanuals,
    addTeam,
    AddStation,
    gethome,
    staff_number,
    DeleteStation,
    deleteEmployee,
    getConstructionArea,
    addConstructionArea,
    updateConstructionArea,
    deleteConstructionArea, submitEmployeeInfo
}