<!-- TODO: fix weird spacing change when menu is opened -->
<!-- TODO: fix inaccurate naming conventions for stuff -->

<template>
    <aside :class="`${isOpened && 'is-opened'}`">
    
        <div class="menu-toggle-wrap">
            <button class="menu-toggle">
                <span class="material-icons" @click="ToggleMenu">
                    keyboard_double_arrow_right
                </span>
            </button>
        </div>

        <h3>Administrator Menu</h3> <!-- TODO: make this dyanmic, keep as is if user is admin if not chance to "User Menu" -->
        <div class="menu">
            <router-link class="button" to ="/">
                <span class="material-icons">home</span>
                <span class="text">Report Dashboard</span>
            </router-link>

<<<<<<< Updated upstream
            <router-link class="button" to ="/infographics"> <!-- TODO: make if statement to confirm user is admin -->
=======
            <router-link class="button" to ="/infographics">
>>>>>>> Stashed changes
                <span class="material-icons">insert_chart</span>
                <span class="text">Infographics</span>
            </router-link>

            <router-link class="button" to ="/current">
                <span class="material-icons">add_task</span>
                <span class="text">Create Report</span>
            </router-link>

            <router-link class="button" to ="/about"> <!-- TODO: make if statement to confirm user is admin -->
                <span class="material-icons">contact_page</span>
                <span class="text">Game Profile</span>
            </router-link>
        </div>
    </aside>
</template>

<script setup>
import { ref } from 'vue'

const isOpened = ref(false)

const ToggleMenu = () => {
    isOpened.value = !isOpened.value
}

</script>

<style lang="scss" scoped>
aside {
    
    display: flex;
    flex-direction: column;
    width: calc(2rem + 32px);
    min-height: 100vh;
    overflow: hidden;
    padding : 1rem;
    position: absolute;
    z-index: 99;



    background-color: #333;
    color: var(--light);

    transition: 0.2s ease-out;

    .menu-toggle-wrap {
        display: flex;
        justify-content: flex-end;
        margin-bottom: 1rem;
        position: relative;
        top: 0;
        transition: 0.2s ease-out;

        .menu-toggle{
            transition: 0.2s ease-out;

            .material-icons {
                font-size: 2rem;
                color: var(--light);
            }

            &:hover {
                .material-icons {
                    color: var(--primary);
                    transform: translateX(0.5rem);
                    transition: 0.2s ease-out;
                }
            }
        }
    }

    h3, .button .text{
        opacity: 0;
        transition: 0.3s ease-out;
    }
    .menu {
        margin: 0 -1rem;
        .button {
            display: flex;
            align-items: center;
            text-decoration: none;
            padding: 0.5rem 1rem;
            transition : 0.2s ease-out;

            .material-icons{
                font-size: 2rem;
                color: var(--light);
                transition: 0.2s ease-out;
            }

            .text{
                color: var(--light);
                transition : 0.2s ease-out;
            }

            &:hover, &.router-link-exact-active {
                background-color: var(--light);

                .material-icons{
                  color: var(--primary);
                }
                .text {
                    color: var(--primary);
                }
            }
        }
        &.router-link-exact-active {
            background-color: var(--light);
        }
    }
    &.is-opened {
        width : var(--sidebar-width);

        .menu-toggle-wrap {
            top: 0;
            .menu-toggle {
                transform: rotate(-180deg);
            }
        }
        h3, .button .text{
        opacity: 1;
        }
        .button{
            .material-icons {
                margin-right: 1rem;
            }
        }

        h3{
            margin-bottom: 0.5rem;
            font-size: 0.875rem;
            color: var(--light);
            text-transform: uppercase;
        }
    }
    @media (max-width: 768px) {
        position: absolute;
        z-index: 99;

    
    }
}


</style>