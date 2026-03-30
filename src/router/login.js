import login from "@/views/login/login.vue"
import canvass from "@/views/setting/canvass.vue";
import notfound from "@/views/notfound/notfound.vue";
import hotword from "@/views/jobsitemessage/hotwork.vue"
import info_reporting from "@/views/info_reporting/index.vue";

const routes = [
    {
        path: "/login",
        name: "login",
        component: login,
    },
    {
        path: '/canvass',
        name: 'canvass',
        component: canvass,
        meta: {text: '施工区域', icon: "Clock"}
    },
    {
        path: "/notfound",
        name: "notfound",
        component: notfound,
        meta: {text: '404', icon: "Clock"}
    },
    {
        path: '/jobsite/hotwork',
        name: 'hotwork',
        component: hotword
    },
    {path: "/info_reporting", name: "info_reporting", component: info_reporting, meta: {requiresAuth: false}}

];

export default routes;
