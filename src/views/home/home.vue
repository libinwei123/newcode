<!--<script setup>-->
<!--import {onMounted, ref, nextTick} from 'vue'-->
<!--import {ElMessage} from 'element-plus'-->
<!--import * as echarts from 'echarts'-->
<!--import staffhttp from '@/api/staffhttp.js'-->
<!--// import parallelCoordSysCreator from "echarts/types/src/coord/parallel/parallelCreator.js";-->

<!--// 定义响应式数据-->
<!--const xdatas = ref([])-->
<!--const ydatas = ref([])-->
<!--let account_staff_number = ref(0)-->
<!--let week_count = ref(0)-->
<!--onMounted(() => {-->
<!--  const fetchData = async () => {-->
<!--    try {-->
<!--      let response = await staffhttp.staff_number()-->
<!--      account_staff_number.value = response.total_count-->
<!--      week_count.value = response.week_count-->
<!--    } catch (detail) {-->
<!--      // /**/console.log(detail)-->
<!--      ElMessage.error(detail)-->
<!--    }-->
<!--    try {-->
<!--      // 发起异步请求-->
<!--      let rows = await staffhttp.gethome()-->
<!--      // console.log(rows)-->

<!--      // 处理返回数据-->
<!--      rows.forEach(row => {-->
<!--        xdatas.value.push(row.date)-->
<!--        ydatas.value.push(row.employee_count)-->
<!--      })-->

<!--      // 使用 nextTick 确保 DOM 完全加载-->
<!--      await nextTick(() => {-->
<!--        // 基于准备好的dom，初始化echarts实例-->
<!--        const benzhou = echarts.init(document.getElementById('department-staff-count'))-->
<!--        const colors = [-->
<!--          '#c23531', '#2f4554', '#61a0a8', '#d48265', '#91c7ae',-->
<!--          '#749f83', '#ca8622', '#bda29a', '#6e7074', '#546570'-->
<!--        ];-->
<!--        // 绘制图表-->
<!--        benzhou.setOption({-->
<!--          // color: [-->
<!--          //   // '#c23531',-->
<!--          //   // '#2f4554',-->
<!--          //   // '#61a0a8',-->
<!--          //   // '#d48265',-->
<!--          //   '#91c7ae',-->
<!--          //   '#749f83',-->
<!--          //   '#ca8622',-->
<!--          //   '#bda29a',-->
<!--          //   '#6e7074',-->
<!--          //   '#546570',-->
<!--          //   '#c4ccd3'-->
<!--          // ],-->
<!--          tooltip: {},-->
<!--          xAxis: {-->
<!--            data: xdatas.value,-->
<!--            name: "进场日期"-->
<!--          },-->
<!--          yAxis: {-->
<!--            name: "进场人数"-->
<!--          },-->
<!--          series: [-->
<!--            {-->
<!--              name: '进场员工数量',-->
<!--              type: 'bar',-->
<!--              // data: ydatas.value-->
<!--              data: ydatas.value.map((value, index) => ({-->
<!--                value: value,-->
<!--                itemStyle: {-->
<!--                  color: colors[index % colors.length]-->
<!--                }-->
<!--              }))-->
<!--            }-->
<!--          ]-->
<!--        })-->
<!--      })-->
<!--      const meigui = echarts.init(document.getElementById('meitui_count'))-->
<!--      meigui.setOption({-->
<!--        series: [-->
<!--          {-->
<!--            type: 'pie',-->
<!--            data: [-->
<!--              {-->
<!--                value: 335,-->
<!--                name: '起重作业'-->
<!--              },-->
<!--              {-->
<!--                value: 234,-->
<!--                name: '吊装作业'-->
<!--              },-->
<!--              {-->
<!--                value: 1548,-->
<!--                name: '文明施工'-->
<!--              },-->
<!--              {-->
<!--                value: 34,-->
<!--                name: '受限空间'-->
<!--              },-->
<!--              {-->
<!--                value: 543,-->
<!--                name: '防护设施'-->
<!--              }-->
<!--            ],-->
<!--            radius: '80%'-->
<!--          }-->
<!--        ]-->
<!--      })-->
<!--      const permit = echarts.init(document.getElementById('permit_count'))-->
<!--      permit.setOption({-->
<!--        series: [-->
<!--          {-->
<!--            type: 'pie',-->
<!--            data: [-->
<!--              {-->
<!--                value: 335,-->
<!--                name: '吊装作业'-->
<!--              },-->
<!--              {-->
<!--                value: 234,-->
<!--                name: '动土作业'-->
<!--              },-->
<!--              {-->
<!--                value: 65,-->
<!--                name: '动火作业'-->
<!--              },-->
<!--              {-->
<!--                value: 32,-->
<!--                name: '受限空间作业'-->
<!--              },-->
<!--              {-->
<!--                value: 543,-->
<!--                name: '夜间作业'-->
<!--              }-->
<!--            ],-->
<!--            radius: '80%'-->
<!--          }-->
<!--        ]-->
<!--      })-->
<!--    } catch (detail) {-->
<!--      ElMessage.error(detail)-->
<!--    }-->

<!--  }-->


<!--  fetchData()-->
<!--})-->
<!--</script>-->

<!--<template>-->
<!--  <div class="main-container">-->
<!--    <div class="container">-->
<!--      <el-row gutter="20">-->
<!--        <el-col :span="6">-->
<!--          <el-card>-->
<!--            <el-statistic title="员工总数" :value="account_staff_number"/>-->
<!--          </el-card>-->
<!--        </el-col>-->
<!--        <el-col :span="6">-->
<!--          <el-card>-->
<!--            <el-statistic title="本周进场员工" :value="week_count"/>-->
<!--          </el-card>-->
<!--        </el-col>-->
<!--        <el-col :span="6">-->
<!--          <el-card>-->
<!--            <el-statistic title="本周隐患数据" :value="20"/>-->
<!--          </el-card>-->
<!--        </el-col>-->
<!--        <el-col :span="6">-->
<!--          <el-card>-->
<!--            <el-statistic title="本周隐患数据" :value="20"/>-->
<!--          </el-card>-->
<!--        </el-col>-->
<!--      </el-row>-->
<!--    </div>-->
<!--  </div>-->
<!--  <div class="shangzhou">-->
<!--    <el-card shadow="always" style="width: 90%">-->
<!--      <template #header>-->
<!--        <div class="card-header">-->
<!--          <span>本周进场人员统计</span>-->
<!--        </div>-->
<!--      </template>-->
<!--      <div id="department-staff-count" style="width: 100%; height: 400px;"></div>-->
<!--    </el-card>-->
<!--  </div>-->
<!--  <div class="hidden_danger">-->
<!--    <el-row shadow="always" style="width: 90%; height: 400px" gutter="20">-->
<!--      <el-col :span="12" style="margin-left: -10px">-->
<!--        <el-card>-->
<!--          <template #header>-->
<!--            <div class="card-header">-->
<!--              <span>隐患统计</span>-->
<!--            </div>-->
<!--          </template>-->
<!--          <div id="meitui_count" style="width: 100%;height:300px"></div>-->
<!--        </el-card>-->
<!--      </el-col>-->
<!--      <el-col :span="12" style="margin-left: 10px" class="zuoye">-->
<!--        <el-card>-->
<!--          <template #header>-->
<!--            <div class="card-header">-->
<!--              <span>作业票统计</span>-->
<!--            </div>-->
<!--          </template>-->
<!--          <div id="permit_count" style="width: 100%;height:300px"></div>-->
<!--        </el-card>-->
<!--      </el-col>-->
<!--    </el-row>-->
<!--  </div>-->
<!--</template>-->

<!--<style scoped>-->
<!--.main-container {-->
<!--  display: flex;-->
<!--  justify-content: center;-->
<!--}-->

<!--.container {-->
<!--  text-align: center;-->
<!--  width: 90%;-->
<!--}-->

<!--.shangzhou {-->
<!--  display: flex;-->
<!--  justify-content: center;-->
<!--  margin-top: 10px;-->
<!--}-->

<!--.hidden_danger {-->
<!--  display: flex;-->
<!--  justify-content: center;-->
<!--  margin-top: 10px;-->
<!--}-->

<!--.zuoye {-->
<!--  padding-right: 0 !important;-->
<!--}-->

<!--</style>-->
<script setup>
import { onMounted, ref, nextTick } from 'vue'
import { ElMessage } from 'element-plus'
import * as echarts from 'echarts'
import staffhttp from '@/api/staffhttp.js'

// 响应式数据
const xdatas = ref([])
const ydatas = ref([])
const account_staff_number = ref(0)
const week_count = ref(0)

// 优化后的颜色方案
const chartColors = {
  bar: ['#36a3eb', '#34bfa3', '#f4516c', '#ffb822', '#716aca'],
  pie1: ['#36a3eb', '#34bfa3', '#f4516c', '#ffb822', '#716aca'],
  pie2: ['#716aca', '#34bfa3', '#f4516c', '#ffb822', '#36a3eb']
}

onMounted(async () => {
  try {
    // 数据获取
    const [staffRes, homeRes] = await Promise.all([
      staffhttp.staff_number(),
      staffhttp.gethome()
    ])

    account_staff_number.value = staffRes.total_count
    week_count.value = staffRes.week_count

    // 处理图表数据
    xdatas.value = homeRes.map(item => item.date)
    ydatas.value = homeRes.map(item => item.employee_count)

    await nextTick(() => {
      initBarChart()
      initPieCharts()
    })
  } catch (error) {
    ElMessage.error(error.message || '数据加载失败')
  }
})

// 初始化柱状图
const initBarChart = () => {
  const chart = echarts.init(document.getElementById('department-staff-count'))
  chart.setOption({
    tooltip: {
      trigger: 'axis',
      formatter: '{b}<br />进场人数: {c}人'
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '10%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      data: xdatas.value,
      axisLabel: {
        color: '#666',
        rotate: 45
      },
      axisLine: {
        lineStyle: {
          color: '#ddd'
        }
      }
    },
    yAxis: {
      type: 'value',
      axisLabel: {
        color: '#666'
      },
      splitLine: {
        lineStyle: {
          color: '#f5f5f5'
        }
      }
    },
    series: [{
      name: '进场人数',
      type: 'bar',
      data: ydatas.value,
      itemStyle: {
        color: params => chartColors.bar[params.dataIndex % chartColors.bar.length],
        borderRadius: [4, 4, 0, 0]
      },
      barWidth: '60%'
    }]
  })
}

// 初始化饼图
const initPieCharts = () => {
  const pieOptions = {
    tooltip: {
      trigger: 'item',
      formatter: '{a}<br/>{b}: {c} ({d}%)'
    },
    legend: {
      orient: 'vertical',
      left: 'right',
      top: 'middle',
      textStyle: {
        color: '#666'
      }
    },
    series: [{
      type: 'pie',
      radius: ['40%', '70%'],
      avoidLabelOverlap: false,
      label: {
        show: true,
        formatter: '{b|{b}}\n{c|{c}人}',
        rich: {
          b: {
            fontSize: 12,
            color: '#333'
          },
          c: {
            fontSize: 11,
            color: '#999'
          }
        }
      },
      itemStyle: {
        borderRadius: 6,
        borderColor: '#fff',
        borderWidth: 2
      }
    }]
  }

  // 隐患统计
  const dangerChart = echarts.init(document.getElementById('meitui_count'))
  dangerChart.setOption({
    ...pieOptions,
    color: chartColors.pie1,
    series: [{
      ...pieOptions.series[0],
      data: [
        { value: 335, name: '起重作业' },
        { value: 234, name: '吊装作业' },
        { value: 1548, name: '文明施工' },
        { value: 34, name: '受限空间' },
        { value: 543, name: '防护设施' }
      ]
    }]
  })

  // 作业票统计
  const permitChart = echarts.init(document.getElementById('permit_count'))
  permitChart.setOption({
    ...pieOptions,
    color: chartColors.pie2,
    series: [{
      ...pieOptions.series[0],
      data: [
        { value: 335, name: '吊装作业' },
        { value: 234, name: '动土作业' },
        { value: 65, name: '动火作业' },
        { value: 32, name: '受限空间作业' },
        { value: 543, name: '夜间作业' }
      ]
    }]
  })
}
</script>

<template>
  <div class="dashboard-container">
    <!-- 统计卡片 -->
    <el-row :gutter="20" class="stats-row">
      <el-col :xs="24" :sm="12" :md="6" class="stats-col">
        <el-card shadow="hover" class="stats-card">
          <el-statistic
              title="员工总数"
              :value="account_staff_number"
              value-style="color: #36a3eb; font-size: 28px;"
          />
          <template #header>
            <div class="card-header">
              <i class="el-icon-user-solid" style="color: #36a3eb"></i>
              <span>人员统计</span>
            </div>
          </template>
        </el-card>
      </el-col>
      <el-col :xs="24" :sm="12" :md="6" class="stats-col">
        <el-card shadow="hover" class="stats-card">
          <el-statistic
              title="本周进场"
              :value="week_count"
              value-style="color: #34bfa3; font-size: 28px;"
          />
          <template #header>
            <div class="card-header">
              <i class="el-icon-trend-charts" style="color: #34bfa3"></i>
              <span>进场统计</span>
            </div>
          </template>
        </el-card>
      </el-col>
      <el-col :xs="24" :sm="12" :md="6" class="stats-col">
        <el-card shadow="hover" class="stats-card">
          <el-statistic
              title="本周隐患"
              :value="20"
              value-style="color: #f4516c; font-size: 28px;"
          />
          <template #header>
            <div class="card-header">
              <i class="el-icon-warning" style="color: #f4516c"></i>
              <span>隐患统计</span>
            </div>
          </template>
        </el-card>
      </el-col>
      <el-col :xs="24" :sm="12" :md="6" class="stats-col">
        <el-card shadow="hover" class="stats-card">
          <el-statistic
              title="作业票数"
              :value="20"
              value-style="color: #716aca; font-size: 28px;"
          />
          <template #header>
            <div class="card-header">
              <i class="el-icon-document" style="color: #716aca"></i>
              <span>作业统计</span>
            </div>
          </template>
        </el-card>
      </el-col>
    </el-row>

    <!-- 进场统计图表 -->
    <el-card shadow="never" class="chart-card">
      <template #header>
        <div class="chart-header">
          <i class="el-icon-data-analysis"></i>
          <span>本周进场人员统计</span>
        </div>
      </template>
      <div id="department-staff-count" class="chart-container"></div>
    </el-card>

    <!-- 隐患和作业统计 -->
    <el-row :gutter="20" class="chart-row">
      <el-col :xs="24" :sm="24" :md="12" class="chart-col">
        <el-card shadow="never" class="chart-card">
          <template #header>
            <div class="chart-header">
              <i class="el-icon-warning-outline"></i>
              <span>隐患类型分布</span>
            </div>
          </template>
          <div id="meitui_count" class="chart-container"></div>
        </el-card>
      </el-col>
      <el-col :xs="24" :sm="24" :md="12" class="chart-col">
        <el-card shadow="never" class="chart-card">
          <template #header>
            <div class="chart-header">
              <i class="el-icon-tickets"></i>
              <span>作业票类型分布</span>
            </div>
          </template>
          <div id="permit_count" class="chart-container"></div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<style scoped>
.dashboard-container {
  padding: 20px;
  max-width: 1400px;
  margin: 0 auto;
}

.stats-row {
  margin-bottom: 20px;
}

.stats-col {
  margin-bottom: 20px;
}

.stats-card {
  transition: transform 0.3s;
  border: none;
  border-radius: 12px;
}

.stats-card:hover {
  transform: translateY(-5px);
}

.card-header {
  display: flex;
  align-items: center;
  font-size: 16px;
  font-weight: 500;
}

.card-header i {
  font-size: 20px;
  margin-right: 8px;
}

.chart-card {
  margin-bottom: 20px;
  border: none;
  border-radius: 12px;
  box-shadow: 0 2px 12px 0 rgba(0,0,0,0.1);
}

.chart-header {
  display: flex;
  align-items: center;
  font-size: 16px;
  color: #333;
  padding: 16px 0;
  border-bottom: 1px solid #eee;
}

.chart-header i {
  margin-right: 10px;
  color: #36a3eb;
}

.chart-container {
  width: 100%;
  height: 400px;
}

.chart-row {
  margin-top: 20px;
}

@media (max-width: 768px) {
  .dashboard-container {
    padding: 10px;
  }

  .chart-container {
    height: 300px;
  }
}
</style>