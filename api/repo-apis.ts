import {test , request, expect} from '@playwright/test'

export class APIpage{
    
    constructor(){
            
    }
    async creatRepoUsingAPI(reponame:string){
        const apiContext = await request.newContext({
            extraHTTPHeaders: {
                Accept: 'application/vnd.github+json',
                Authorization: `Bearer ${process.env.API_TOKEN}`,
            },
        });
        try {
            const response = await apiContext.post('https://api.github.com/user/repos', {
                data: {
                    name: reponame,
                    description: "This is your first repository",
                    homepage: "https://github.com",
                    private: false,
                    has_issues: true,
                    has_projects: true,
                    has_wiki: true,
                    
                },
            });
            await expect(response.ok()).toBeTruthy();
            expect(await response.json()).toHaveProperty('name');
        } finally {
            await apiContext.dispose();
        }

    }
    async deleteAPIs(reponame:string){
        const apiContext = await request.newContext({
            extraHTTPHeaders: {
                Accept: 'application/vnd.github+json',
                Authorization: `Bearer ${process.env.API_TOKEN}`,
            },
        });
        try {
            const response = await apiContext.delete(`https://api.github.com/repos/ogtester85-ai/${reponame}`);
            expect(response.ok()).toBeTruthy();
        } finally {
            await apiContext.dispose();
        }

    }
}
