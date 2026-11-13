<template>
    <Dialog>
        <form>
            <FieldGroup>
                <Fieldset>
                    <FieldLegend>Register</FieldLegend>
                    <Field Description="Please fill out the form below to create an account.">
                        <FieldLabel for="username">Username</FieldLabel>
                        <FieldInput id="username" type="text" placeholder="Enter your username" />
                    </Field>
                    <Field>
                        <FieldLabel for="email">Email</FieldLabel>
                        <FieldInput id="email" type="email" placeholder="Enter your email" />
                    </Field>
                    <Field>
                        <FieldLabel for="password">Password</FieldLabel>
                        <FieldInput id="password" type="password" placeholder="Enter your password" />
                    </Field>
                    <Field>
                        <FieldLabel for="confirmPassword">Confirm Password</FieldLabel>
                        <FieldInput id="confirmPassword" type="password" placeholder="Confirm your password" />
                    </Field>
                </Fieldset>
            </FieldGroup>>

            <DialogFooter>
                <Button type="submit">Register</Button>
            </DialogFooter> 
        </form>
    </Dialog>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Button } from '@/components/ui/button'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import FieldLegend from '@/components/ui/field/FieldLegend.vue'
</script>
