import http from './http.js'
import * as path from "node:path";

const login = (data) => {
    const path = 'auth/login'
    return http.post(path, data)
}
const secret = () => {
    const path = 'secret'
    return http.get(path)
}

const getuserlist = () => {
    const path = 'auth/list'
    return http.get(path)
}

const getrolelist = () => {
    const path = 'role/list'
    return http.get(path)
}
const Deletelrole = (id) => {
    const path = 'role/delete?id=' + id
    return http.delete(path)
}
const Addrole = (data) => {
    const path = 'role/add'
    return http.post(path, data)
}
const createuser = (data) => {
    const path = 'auth/create'
    return http.post(path, data)
}
const updaterole = (id, data) => {
    const path = 'role/update?id=' + id
    return http.put(path, data)
}
const getroletree = () => {
    const path = 'menu/treelist'
    return http.get(path)
}
const getmenulists = (id) => {
    const path = 'menu/menus' + '?id=' + id
    return http.get(path)
}
const updaterolemenu = (id, data) => {
    const path = 'menu/update' + '?id = ' + id
    return http.put(path, data)
}
const addmenu = (data) => {
    const path = 'menu/add'
    return http.post(path, data)
}
const deletemenu = (id) => {
    const path = 'menu/delete' + '?id=' + id
    return http.delete(path)
}
const deleteuser = (id) => {
    const path = 'auth/detele' + '?id=' + id
    return http.delete(path)
}
const resetpassword = (id) => {
    const path = 'auth/resetpassword' + "?id=" + id
    return http.get(path)
}
const assignRoles = (data) => {
    const path = 'role/assign'
    return http.put(path, data)
}
const updateUser = (data) => {
    const path = 'auth/update'
    return http.put(path, data)
}
const getcapthca = () => {
    const path = 'auth/captcha'
    return http.get(path)
}
export default {
    login,
    secret,
    getuserlist,
    getrolelist,
    Deletelrole,
    Addrole,
    updaterole,
    getroletree,
    getmenulists,
    updaterolemenu,
    addmenu,
    deletemenu,
    createuser,
    deleteuser,
    resetpassword,
    assignRoles,
    updateUser, getcapthca
}