<script setup>
import { ref, onMounted } from 'vue';
import { EmployeeService } from '@/service/EmployeeService';
import { useToast } from 'primevue/usetoast';

const toast = useToast();
const chartData = ref(null);
const chartOptions = ref(null);
const loading = ref(true);

const loadChartData = () => {
    loading.value = true;
    EmployeeService.getEmployees()
        .then((data) => {
            if (!data) return;
            const subset = data.slice(0, 10);
            
            chartData.value = {
                labels: subset.map(emp => emp.employee_name),
                datasets: [
                    {
                        label: 'Salario de Empleados',
                        data: subset.map(emp => emp.employee_salary),
                        backgroundColor: ['rgba(255, 159, 64, 0.2)', 'rgba(75, 192, 192, 0.2)', 'rgba(54, 162, 235, 0.2)', 'rgba(153, 102, 255, 0.2)'],
                        borderColor: ['rgb(255, 159, 64)', 'rgb(75, 192, 192)', 'rgb(54, 162, 235)', 'rgb(153, 102, 255)'],
                        borderWidth: 1
                    }
                ]
            };
            
            chartOptions.value = {
                plugins: {
                    legend: {
                        labels: {
                            color: '#495057'
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            color: '#495057'
                        },
                        grid: {
                            color: '#ebedef'
                        }
                    },
                    x: {
                        ticks: {
                            color: '#495057'
                        },
                        grid: {
                            color: '#ebedef'
                        }
                    }
                }
            };
            
            loading.value = false;
        })
        .catch((error) => {
            console.error(error);
            toast.add({ severity: 'error', summary: 'Error', detail: 'No se pudieron cargar los datos para la gráfica', life: 3000 });
            loading.value = false;
        });
};

onMounted(() => {
    loadChartData();
});
</script>

<template>
    <div class="grid">
        <div class="col-12">
            <div class="card">
                <h5>Generación de Gráficas - Salarios de Empleados</h5>
                <p>Visualización de los salarios de los primeros 10 empleados obtenidos de la API REST.</p>
                <div v-if="loading" class="flex justify-content-center">
                    <i class="pi pi-spin pi-spinner" style="font-size: 2rem"></i>
                </div>
                <Chart v-else type="bar" :data="chartData" :options="chartOptions" />
            </div>
        </div>
    </div>
</template>
