import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useUsersStore = defineStore('users',  {
    state: () => {
       
       const users = {
        0:{
            name: 'Wayne Mogere',
            email: 'waynemwabili@gmail.com',
            phone: 254757842557,
            deliveryAddress: '254, Brookside',
            password: 'asdfghjkl',
            userType:'Admin',
            activeAccount: true
        },
        1:{
            name: 'Chante Patricia',
            email: 'patricia@gmail.com',
            phone: 254757842558,
            deliveryAddress: '254, Kilimani',
            password: 'asdfghjkl',
            userType:'Customer',
            activeAccount: true
        },
        2:{
            name: 'Dan Brown',
            email: 'danbrown@gmail.com',
            phone: 254757842558,
            deliveryAddress: '254, Kileleshwa',
            password: 'asdfghjkl',
            userType:'Customer',
            activeAccount: false
        },
        3:{
            name: 'Issa Tony',
            email: 'issatony@gmail.com',
            phone: 254757842558,
            deliveryAddress: '254, Langata',
            password: 'asdfghjkl',
            userType:'Customer',
            activeAccount: true
        },
        4:{
            name: 'Hera Kisera',
            email: 'herakisera@gmail.com',
            phone: 254757842558,
            deliveryAddress: '254, westlands',
            password: 'asdfghjkl',
            userType:'Customer',
            activeAccount: true
        },
       } 

       return { users }
    },
    actions:{
         
    }
})
