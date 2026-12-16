import {test,expect} from '@playwright/test'
import { APIpage } from '../../api/repo-apis'
import { repoPage } from '../../pages/repo-page'
import { array } from 'node:stream/iter'
const name = 'repo-'+Math.floor(Math.random()*1000)


test('create repo using the api',async({page})=>{

        // page.on('requestfailed', request => {
        //         console.error(`[requestfailed] ${request.method()} ${request.url()} ${request.failure()?.errorText}`);
        // });
        // page.on('response', response => {
        //         if (response.status() >= 400) {
        //                 console.error(`[HTTP ${response.status()}] ${response.url()}`);
        //         }
        // });

                        const repoarray = ["repo-244","autorepo22_1796119841365","autorepo22_1796119595993","autorepo22_1796119446872","autorepo_1795760463471","auto_repo-373707-325135-779053","auto_repo-373707-325135","auto_repo-373707","autorepo_1792322119175","autorepo_1792322026878"]

                  for (const element of repoarray) {
            test.setTimeout(360000)
      
        const createRepoApi = new APIpage();
                                     await createRepoApi.deleteAPIs(element);
      }
})