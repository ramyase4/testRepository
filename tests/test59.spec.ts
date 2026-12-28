import {test as base,expect,Page} from '@playwright/test';
//import {expect} from '@playwright/test';


//Create type of the fixture
type loggedUser={loggedInUser:Page}

export const test=base.extend <loggedUser> ({
   loggedInUser: async({page} , use)=> {
      //Login steps
      console.log("Login successful");
      await use(page);

   }
})

export{expect}