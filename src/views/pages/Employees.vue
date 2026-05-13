<script setup>
import { ref, onMounted } from 'vue';
import { EmployeeService } from '@/service/EmployeeService';
import { useToast } from 'primevue/usetoast';

const toast = useToast();
const employees = ref([]);
const fullEmployeeList = ref([]); // Guardamos la lista completa para búsqueda local
const employeeId = ref('');
const loading = ref(false);
const searching = ref(false);

const loadEmployees = () => {
    loading.value = true;
    EmployeeService.getEmployees()
        .then((data) => {
            employees.value = data || [];
            fullEmployeeList.value = data || [];
            loading.value = false;
        })
        .catch((error) => {
            console.error(error);
            toast.add({ severity: 'error', summary: 'Error', detail: 'No se pudieron cargar los empleados', life: 3000 });
            loading.value = false;
        });
};

const searchEmployee = () => {
    const id = employeeId.value.trim();
    if (!id) {
        toast.add({ severity: 'warn', summary: 'Atención', detail: 'Por favor ingrese un ID', life: 3000 });
        return;
    }

    searching.value = true;
    
    // Intentar primero búsqueda por API
    EmployeeService.getEmployeeById(id)
        .then((data) => {
            if (data) {
                employees.value = [data];
                toast.add({ severity: 'success', summary: 'Éxito', detail: 'Empleado encontrado vía API', life: 3000 });
            } else {
                throw new Error("Not found in API");
            }
            searching.value = false;
        })
        .catch(() => {
            // Fallback: Si la API de búsqueda individual falla (común en Dummy REST API), 
            // buscamos en la lista que ya cargamos al inicio.
            const localMatch = fullEmployeeList.value.find(emp => emp.id == id);
            if (localMatch) {
                employees.value = [localMatch];
                toast.add({ severity: 'info', summary: 'Búsqueda Local', detail: 'Empleado encontrado en lista cargada', life: 3000 });
            } else {
                toast.add({ severity: 'warn', summary: 'No encontrado', detail: 'No existe un empleado con ese ID', life: 3000 });
            }
            searching.value = false;
        });
};

onMounted(() => {
    loadEmployees();
});
</script>

<template>
    <div class="flex flex-col gap-8">
        <div class="card">
            <h5>Consumir API REST Empleado</h5>
            <div class="flex flex-wrap items-end gap-4">
                <div class="flex flex-col gap-2 flex-1 min-w-[200px]">
                    <label for="employeeId" class="font-bold">Id Emp:</label>
                    <InputText id="employeeId" v-model="employeeId" placeholder="Ej: 1, 2, 22..." @keyup.enter="searchEmployee" />
                </div>
                <div class="flex gap-2">
                    <Button type="button" label="Consultar Datos" icon="pi pi-search" :loading="searching" @click="searchEmployee" />
                    <Button type="button" label="Limpiar / Recargar" icon="pi pi-refresh" severity="secondary" @click="loadEmployees" />
                </div>
            </div>
            <small class="block mt-2 text-gray-500">Sugerencia: Prueba con ID 1 (Tiger Nixon) o 22 (Yuri Berry).</small>
        </div>

        <div class="card">
            <h5>Lista de Empleados</h5>
            <DataTable :value="employees" :paginator="true" :rows="10" :loading="loading" 
                dataKey="id" responsiveLayout="scroll" :rowsPerPageOptions="[5, 10, 20]"
                paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
                currentPageReportTemplate="Mostrando {first} a {last} de {totalRecords} empleados">
                <Column field="id" header="ID" :sortable="true"></Column>
                <Column field="employee_name" header="Nombre del Empleado" :sortable="true"></Column>
                <Column field="employee_salary" header="Salario" :sortable="true">
                    <template #body="slotProps">
                        ${{ Number(slotProps.data.employee_salary).toLocaleString() }}
                    </template>
                </Column>
                <Column field="employee_age" header="Edad" :sortable="true"></Column>
            </DataTable>
        </div>
    </div>
</template>
