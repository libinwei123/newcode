<script setup name="jobsitelist">
import {ref, onMounted, watch, reactive} from "vue";
import {useAuthStore} from "@/stores/auth"

const authStore = useAuthStore()
let realname = authStore.user.realname


let security_measures = ref([
  {message: '具有已批准的消防安全制度、消防安全操作规程及火灾事故应急预案。', confirm: ''},
  {message: '已对相关人员进行安全培训及交底。', confirm: ''},
  {message: '配备足够的消防器材。', confirm: ''},
  {message: '清除动火点周围易燃物，或采取覆盖、隔离等措施。', confirm: ''},
  {message: '高处作业采取防火花飞溅措施。', confirm: ''},
  {message: '所有与动火部位连接的物料等管线进行有效隔离，并经蒸汽吹扫或水洗合格。', confirm: ''},
  {message: '乙炔气瓶(禁止卧放)、氧气瓶与火源间的距离不得少于10米。', confirm: ''}
])
watch(security_measures, (newValue, oldValue) => {
  // console.log("new person: ", security_measures);
}, {deep: true})
let hot_form = reactive({
  applicant: realname,
  identifier: "",
  unit_works: "",
  period_of_validity: "",
  general_contractor: "",
  construction_contractor: "",
  guardian: "",
  hot_work_personnel: "",
  hot_work_area: "",
  homework_content: "",
})
let formRef = ref()


// 打印方法
const printCardContainer = () => {
  const container = document.getElementById("card-container");
  if (!container) {
    alert("未找到打印区域，请确认区域已渲染！");
    return;
  }
  // 设置宽度和边距以适应打印
  container.style.width = "100%";
  container.style.padding = "10px";
  container.style.boxSizing = "border-box";
  // 克隆打印区域的 DOM
  const clonedNode = container.cloneNode(true);

  // 获取当前页面的样式
  const styles = Array.from(document.querySelectorAll("link[rel='stylesheet'], style"))
      .map(style => style.outerHTML)
      .join("\n");

  // 创建打印窗口
  const printWindow = window.open("", "_blank");
  printWindow.document.write(`
    <html>
      <head>
        <title>打印页面</title>
        ${styles} <!-- 插入页面样式 -->
      </head>
      <body>
        ${clonedNode.outerHTML} <!-- 插入克隆的打印内容 -->
      </body>
    </html>
  `);
  printWindow.document.close();
  printWindow.print();
  printWindow.close();
};

</script>

<template>
  <!-- 打印按钮 -->
  <button @click="printCardContainer">打印卡片内容</button>
  <div class="card-container" id="card-container">
    <el-card style="width: 800px">
      <div style="margin-left: 20px;margin-right: 20px">
        <el-row>
          <el-col :span="4">
            <img src="../../../public/公司logo.png" height="50" width="100"/>
          </el-col>
          <el-col :span="16" style="text-align:center">
            <h3>泸州长江经济开发区石洞污水处理厂项目(一批次)</h3>
            <h3>动火作业许可证</h3>
          </el-col>

        </el-row>
        <el-divider/>
        <el-form label-position="top" :model="hot_form" ref="formRef">
          <el-row :gutter="10">
            <el-col :span="12">
              <el-form-item label="申请人" prop="applicant">
                <el-input placeholder="申请人" disabled v-model="hot_form.applicant"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="流程编号" prop="identifier">
                <el-input placeholder="流程编号" v-model="hot_form.identifier"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="单位工程" prop="unit_works">
                <el-input placeholder="请输入单位工程" v-model="hot_form.unit_works"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="有效期" prop="period_of_validity">
                <el-date-picker type="date" placeholder="请选择有效期" style="width: 100%"
                                v-model="hot_form.period_of_validity"></el-date-picker>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="总承包商" prop="general_contractor">
                <el-input placeholder="请输入总承包商" v-model="hot_form.general_contractor"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="施工承包商" prop="construction_contractor">
                <el-input placeholder="请输入施工承包商" v-model="hot_form.construction_contractor"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="监护人" prop="guardian">
                <el-input placeholder="请输入监护人" v-model="hot_form.guardian"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12" prop="hot_work_personnel">
              <el-form-item label="动火人员">
                <el-input placeholder="请输入动火人员" v-model="hot_form.hot_work_personnel"></el-input>
              </el-form-item>
            </el-col>

            <el-col :span="12">
              <el-form-item label="动火部位" border-radius prop="hot_work_area">
                <el-input placeholder="请输入动火部位" v-model="hot_form.hot_work_area"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="作业内容" prop="homework_content">
                <el-input placeholder="请输入作业内容" v-model="hot_form.homework_content"></el-input>
              </el-form-item>
            </el-col>
            <el-col>
              <div>
                <el-table style="width: 100%;" :data="security_measures" fit border>
                  <el-table-column label="序号" width="100">
                    <template #default="scope">
                      {{ scope.$index + 1 }}
                    </template>
                  </el-table-column>
                  <el-table-column prop="message" label="主要安全措施" min-width="100"></el-table-column>
                  <el-table-column prop="item" label="安全措施确认">
                    <template #default="scope">
                      <el-radio-group v-model="scope.row.confirm">
                        <el-radio value="1">是</el-radio>
                        <el-radio value="0">否</el-radio>
                        <el-radio value="2">不涉及</el-radio>
                      </el-radio-group>
                    </template>

                  </el-table-column>
                </el-table>
              </div>
            </el-col>
          </el-row>
        </el-form>

      </div>
    </el-card>
  </div>


<!--  <div class="steps_list">-->
<!--    <el-steps style="margin-top: 10px" :active="2" align-center>-->
<!--      <el-step title="发起流程"/>-->
<!--      <el-step title="审批中"/>-->
<!--      <el-step title="作业中"/>-->
<!--      <el-step title="已关闭"/>-->
<!--    </el-steps>-->
<!--  </div>-->

</template>

<style scoped>


.card-container {
  display: flex;
  justify-content: center;
}

@media print {
  .form-container, .form-container * {
    visibility: hidden;
  }

  .card-container, .card-container * {
    visibility: visible;
  }

  .card-container {
    position: absolute;
    left: 0;
    top: 0;
  }
}
</style>