import http from './http.js'
import * as path from "node:path";


const jobticketlist = (params) => {
    const path = 'jobticket/work-tickets/'
    return http.get(path, params)
}
const createTicket = (ticketData) => {
    const path = 'jobticket/create_ticket/'
    return http.post(path, ticketData)
}
// 获取作业票PDF
const getTicketPdf = (id) => {
    // 使用路径参数格式
    const path = `jobticket/get_ticket_pdf/${id}/`
    // 使用getfile方法，设置responseType: 'blob'
    return http.getfile(path, {})
}
const SubmitTicketApproval = (id) => {
    const path = 'jobticket/submit_ticket?id=' + id
    return http.get(path)
}
const DeleteTicket = (id) => {
    const path = 'jobticket/delete_ticket?id=' + id
    return http.get(path)
}
const UpdateTicket = (id, data) => {
    const path = 'jobticket/update_ticket?id=' + id
    return http.put(path, data)
}
const GetTicketType = () => {
    const path = 'jobticket/work-types'
    return http.get(path)
}
// getTickets(params = {}) {
//     return http.get('/api/tickets', { params })
// },
//
// // 获取单个作业票详情
// getTicketById(id) {
//     return http.get(`/api/tickets/${id}`)
// },
//
// // 更新作业票
// updateTicket(id, data) {
//     return http.put(`/api/tickets/${id}`, data)
// },
//
// // 删除作业票
// deleteTicket(id) {
//     return http.delete(`/api/tickets/${id}`)
// },
//
// // 提交审批
// submitApproval(id) {
//     return http.post(`/api/tickets/${id}/submit`)
// }
export default {
    jobticketlist, createTicket, getTicketPdf, SubmitTicketApproval, DeleteTicket, UpdateTicket, GetTicketType
}