import home from '@/views/home/home.vue'
import frame from '@/views/frame/frame.vue'
import stafflist from "@/views/staff/list.vue"
import staffadd from "@/views/staff/add_old.vue"
import responsibility from "@/views/setting/responsibility_maintenance.vue"
import risk from "@/views/setting/risk_maintenance.vue"
import station from "@/views/setting/station_maintenance.vue"
import team from "@/views/setting/team_maintenance.vue"
import unit from "@/views/setting/unit_maintenance.vue"
import violation from "@/views/setting/violation_type_maintenance.vue"
import staff from "@/views/staff/index.vue"
import setting from "@/views/setting/index.vue"
import jobsite from "@/views/jobsite/index.vue"
import jobticketmangement from "@/views/jobticketmanagement/index.vue"
import workTicketList from "@/views/jobticketmanagement/workTicketList.vue"
import approval_list from "@/views/approval/list.vue"
// import WorkTicketCreate from "@/views/jobticketmanagement/WorkTicketCreate.vue"
import jobsitelist from "@/views/jobsite/list.vue"
import jobsitedesign from "@/views/jobsite/design.vue"
import user from "@/views/user/index.vue"
import userlist from "@/views/user/list.vue"
import rolelist from "@/views/setting/role_list.vue"
import menuslist from "@/views/setting/menus_list.vue"
import ceshiye from "@/views/setting/ceshiye.vue"
import ConstructionArea from "@/views/setting/ConstructionArea.vue";
import canvass from "@/views/setting/canvass.vue"
import createjobsite from "@/views/jobsite/create.vue"
import JobTicketList from "@/views/jobsite/JobTicketList.vue";
import station_maintenance from "@/views/setting/station_maintenance.vue";
// import {create} from "axios";

const routes = [
    {
        path: "/", name: "frame", component: frame, meta: {text: "首页"}, children: [
            {path: '/', name: 'home', component: home, meta: {text: "首页", icon: "HomeFilled"},},
            {
                path: "/user",
                name: "user",
                component: user,
                meta: {text: "用户管理", icon: "Avatar"},
                children: [
                    {
                        path: '/user/list',
                        name: 'userlist',
                        component: userlist,
                        meta: {text: "用户列表", icon: "List"}
                    },
                ]
            },
            {
                path: "/staff",
                name: "staff",
                component: staff,
                meta: {text: "员工管理", icon: "UserFilled"},
                children: [
                    {
                        path: '/staff/list',
                        name: 'stafflist',
                        component: stafflist,
                        meta: {text: "员工列表", icon: "List"}
                    },
                    {path: '/staff/add', name: 'staffadd', component: staffadd, meta: {text: "新增员工", icon: "Plus"}},
                ]
            },
            {
                path: "/jobticketmanagement",
                name: "jobticketmanagement",
                component: jobticketmangement,
                meta: {text: "新作业票管理", icon: "UserFilled"},
                children: [
                    {
                        path: '/jobticketmanagement/WorkTicketList',
                        name: 'workTicketList',
                        component: workTicketList,
                        meta: {text: '作业票管理', icon: "List"}
                    },
                    // {
                    //     path: '/jobticketmanagement/WorkTicketCreate',
                    //     name: 'workTicketCreate',
                    //     component: WorkTicketCreate,
                    //     meta: {text: '创建作业票', icon: "Plus"}
                    // }
                ]
            },
            {
                path: "/jobsite",
                name: "jobsite",
                component: jobsite,
                meta: {text: "作业票管理", icon: 'Clock'},
                children: [
                    {
                        path: '/jobsite/JobTicketList',
                        name: "JobTicketList",
                        component: JobTicketList,
                        meta: {text: "作业票列表", icon: "List"}
                    },
                    {
                        path: '/jobsite/design',
                        name: "jobsitedesign",
                        component: jobsitedesign,
                        meta: {text: "作业票设计", icon: "Clock"}
                    },
                    {
                        path: '/jobsite/create',
                        name: "jobsitecreate",
                        component: createjobsite,
                        meta: {text: "创建作业票", icon: "Plus"},
                    }
                ]
            },
            {
                path: "/setting", name: "setting", component: setting, meta: {text: "系统设置", icon: "Setting"},
                children: [
                    {
                        path: '/setting/responsibility',
                        name: 'responsibility',
                        component: responsibility,
                        meta: {text: "责任书", icon: "Clock"}
                    },
                    {path: '/setting/risk', name: 'risk', component: risk, meta: {text: "风险告知卡", icon: "Clock"}},
                    {
                        path: '/setting/station',
                        name: 'station',
                        component: station,
                        meta: {text: "岗位", icon: "Clock"}
                    },
                    {path: '/setting/team', name: 'team', component: team, meta: {text: "班组", icon: "Clock"}},
                    {path: '/setting/unit', name: 'unit', component: unit, meta: {text: "单位", icon: "Clock"}},
                    {
                        path: '/setting/violation',
                        name: 'violation',
                        component: violation,
                        meta: {text: "违章种类", icon: "Clock"}
                    },
                    {
                        path: '/setting/role_list',
                        name: 'rolelist',
                        component: rolelist,
                        meta: {text: "角色管理", icon: "Notebook"}
                    },
                    {
                        path: "/setting/menus_list",
                        name: 'menus_list',
                        component: menuslist,
                        meta: {text: "菜单管理", icon: "Notebook"}
                    },
                    {
                        path: '/setting/ceshiye',
                        name: 'ceshiye',
                        component: ceshiye,
                        meta: {text: '测试页', icon: "Clock"}
                    },
                    {
                        path: '/setting/ConstructionArea',
                        name: 'ConstructionArea',
                        component: ConstructionArea,
                        meta: {text: '施工区域', icon: "Clock"}
                    },
                    {
                        path: '/setting/station_maintenance',
                        name: 'station_maintenance',
                        component: station_maintenance,
                    }
                ]
            },
            {
                path: "/approval",
                name: "approval",
                meta: {text: '流程管理'},
                children: [
                    {
                        path: '/approval/list',
                        name: 'approval_list',
                        component: approval_list
                    }
                ]
            },
        ]
    },
]
export default routes