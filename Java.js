       function validateform(){
        //this is the function
            let form = document.formApp;
            //called back to the id of the form
            let fullname= form.txtfullname.value.trim();
            //i made it so full name would equal the name i gave my question

            let message = document.getElementById("divmessage")
            //this is so the error pops up in the div

            if(fullname.length == 0){
                message.textContent = "Enter your full name."
                return false;
                //i used full name because its equal the name i gave my question and if the user inputs nothing they get an error
            }

            return true;
            //nothing will happen if they input the right info
        }
        function validateform1(){
             let form = document.formApp1;
            let fullhomeadress = form.homeadress.value.trim();

            let message = document.getElementById("divmessage")

            if(fullhomeadress.length == 0){
                message.textContent = "Enter your full Home Adress."
                return false;
            }

            return true;



        }
        //did the same thing just edited the info to match questin 2

       
        function validateform2(){
             let form = document.formApp2;
            let yourexperince = form.Experince.value.trim();

            let message = document.getElementById("divmessage")

            if(yourexperince.length == 0){
                message.textContent = "Please Enter your Experince."
                return false;
            }

            return true;



        }

        //did the same thing just edited the info to match questin 3
             
        function validateform3(){
             let form = document.formApp3;
            let catsname = form.Name.value.trim();

            let message = document.getElementById("divmessage")

            if(catsname.length == 0){
                message.textContent = "Please Enter the Cat's Name."
                return false;
            }

            return true;



        }
        //did the same thing just edited the info to match questin 4

                 
        function validateform4(){
             let form = document.formApp4;
            let catsage = form.Age.value.trim();

            let message = document.getElementById("divmessage")

            if(catsage.length == 0){
                message.textContent = "Please Enter the Cat's Age."
                return false;
            }

            return true;



        }
        //did the same thing just edited the info to match questin 5