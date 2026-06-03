
export const adminLocators = ({
    // Elementos que se buscan por TestId
    testIds: {
        navAdminBlogBtn: 'nav-admin-blog',
        navAdminUsersBtn: 'nav-admin-users',
        usersSearchInput: 'users-search-input',
        userRowButton: 'user-row-2189',

    },
    // Elementos que se buscan por su Rol y Nombre
    roles: {
        nuevoPostLink: { role: 'link' as const, name: '+ Nuevo Post' },
        postTitleInput: { role: 'textbox' as const, name: 'Post title' },
        saveDraftBtn: { role: 'button' as const, name: 'Save draft' },
        genericTextbox: { role: 'textbox' as const },
        sendEmailButton: { role: 'button' as const, name: '📧' },
        emailSubjectInput: { role: 'textbox' as const, name: 'Asunto del email…' },
        emailBodyInput: { role: 'textbox' as const, name: '<p>Hola,</p> <p>Te escribo' },
        enviarEmailBtn: { role: 'button' as const, name: /Enviar/ },
        blogcreation: { role: 'cell' as const, name: postTitle => postTitle},
        userfilter: { role: 'cell' as const, name: 'testcomprauno@yopmail.com'  }
       



    },
    // Elementos que se buscan por selectores CSS de Playwright
    css: {
        emailEnviado: '✓ Email enviado a j.'
    }
});