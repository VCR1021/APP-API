<script setup>
import { ref, onMounted } from 'vue';
import { EmployeeService } from '@/service/EmployeeService';
import { useToast } from 'primevue/usetoast';

const toast = useToast();
const lineData = ref(null);
const lineOptions = ref(null);
const loading = ref(true);

const loadChartData = async () => {
    loading.value = true;
    try {
        const res = await EmployeeService.getMarketData();
        
        // Algoritmo de extracción de datos (según código en imagen)
        const listafechas = [];
        const listavalores = [];

        for (var i = 0; i < res.length; i++) {
            var counter = res[i];
            listafechas.push(counter.date);
            listavalores.push(counter.close);
        }

        lineData.value = {
            labels: listafechas,
            datasets: [
                {
                    label: 'Cambio porcentual trimestral',
                    data: listavalores,
                    fill: false,
                    backgroundColor: '#2f4860',
                    borderColor: '#2f4860',
                    tension: 0.4
                }
            ]
        };

        lineOptions.value = {
            plugins: {
                legend: {
                    labels: {
                        color: '#495057'
                    }
                }
            },
            scales: {
                x: {
                    ticks: {
                        color: '#495057'
                    },
                    grid: {
                        color: '#ebedef'
                    }
                },
                y: {
                    ticks: {
                        color: '#495057'
                    },
                    grid: {
                        color: '#ebedef'
                    }
                }
            }
        };
    } catch (error) {
        console.error(error);
        toast.add({ severity: 'error', summary: 'Error', detail: 'No se pudieron cargar los datos de la gráfica', life: 3000 });
    } finally {
        loading.value = false;
    }
};

onMounted(() => {
    loadChartData();
});
</script>

<template>
    <div class="grid">
        <div class="col-12">
            <div class="card">
                <h5>API de datos históricos del mercado de valores de Lyon, Francia</h5>
                <div v-if="loading" class="flex justify-content-center p-5">
                    <i class="pi pi-spin pi-spinner" style="font-size: 3rem"></i>
                </div>
                <Chart v-else type="line" :data="lineData" :options="lineOptions" />
            </div>
        </div>
    </div>
</template>
