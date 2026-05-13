import axios from 'axios';

// Datos de respaldo para Empleados
const fallbackEmployees = [
    { id: 1, employee_name: "Tiger Nixon", employee_salary: 320800, employee_age: 61 },
    { id: 2, employee_name: "Garrett Winters", employee_salary: 170750, employee_age: 63 },
    { id: 3, employee_name: "Ashton Cox", employee_salary: 86000, employee_age: 66 },
    { id: 4, employee_name: "Cedric Kelly", employee_salary: 433060, employee_age: 22 },
    { id: 5, employee_name: "Airi Satou", employee_salary: 162700, employee_age: 33 },
    { id: 22, employee_name: "Yuri Berry", employee_salary: 675000, employee_age: 40 }
];

// Datos de respaldo para Gráficas (Mercado de Valores)
const fallbackMarketData = [
    {"date": "2017-01-05", "close": 121.22},
    {"date": "2017-01-06", "close": 122.34},
    {"date": "2017-01-09", "close": 121.80},
    {"date": "2017-01-10", "close": 122.50},
    {"date": "2017-01-11", "close": 123.15},
    {"date": "2017-01-12", "close": 122.90},
    {"date": "2017-01-13", "close": 123.45},
    {"date": "2017-01-17", "close": 124.00},
    {"date": "2017-01-18", "close": 123.85},
    {"date": "2017-01-19", "close": 124.50}
];

export const EmployeeService = {
    getEmployees() {
        return axios.get('http://dummy.restapiexample.com/api/v1/employees')
            .then(res => res.data.data)
            .catch(() => fallbackEmployees);
    },

    getEmployeeById(id) {
        return axios.get(`http://dummy.restapiexample.com/api/v1/employee/${id}`)
            .then(res => res.data.data)
            .catch(() => fallbackEmployees.find(e => e.id == id) || null);
    },

    // Nuevo método para datos históricos del mercado
    getMarketData() {
        const url = 'https://eodhistoricaldata.com/api/eod/MCD.US?from=2017-01-05&to=2017-02-07&period=d&fmt=json&api_token=OeAFFmMliFG5orCUuwAKQ8l4WWFQ67YX';
        return axios.get(url)
            .then(res => res.data)
            .catch(() => {
                console.warn("API de Mercado falló, usando datos de respaldo.");
                return fallbackMarketData;
            });
    }
};
