import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import RegisterView from '../views/RegisterView.vue'
import Admission from '../views/Admission.vue'
import ProfileVerification from '@/views/ProfileVerification.vue'
import ProfileInput from '@/views/ProfileEntry.vue'
import ProfileEntry from '@/views/ProfileEntry.vue'
import Document from '@/views/Document.vue'
const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/register', name: 'register', component: RegisterView },
    { path: '/admission', name: 'admission', component: Admission },
    { path: '/profileverification', name: ' profileverification', component: ProfileVerification },
    { path: '/profileentry', name: 'profileinput', component: ProfileEntry },
    { path: '/document', name: 'document', component: Document }

  ],
})


export default router