const emailArr = [
    "hotmail.com", "gmail.com", "yahoo.com", "mail.com", "mail2web.com",
    "webmail.aol.com", "mailinator.com", "lycos.com", "netaddress.com", "fastmail.fm",
    "walla.com", "postmaster.co.uk", "zzn.com", "10minutemail.com", "pookmail.com",
    "doramail.com", "dodgeit.com", "thatweb.com", "outlook.com", "xasamail.com",
    "myrealbox.com", "mail.excite.com", "mail2world.com", "e-mailanywhere.com", "orgoo.com",
    "aventuremail.com", "mail.zappo.com", "live.com", "cowstore.net", "directmail24.net",
    "matra.site", "sharklasers.com", "guerrillamail.info", "desoz.com", "vssms.com",
    "vmentorgk.com", "ahem.email", "list.ru"
];


const regionsList = [{ lable: "AP", value: "ap" }, { lable: "US", value: "us" }, { lable: "EU", value: "eu" }, { lable: "ME", value: "me" }];

const localSignAPIUrl = "https://localhost:7001";
const localAngularUrl = "http://localhost:4200";
let timeZoneName = "";
let timeZoneValue = "";

$(document).ready(function () {
   
    setregionDropdown();
    CalcRegByTimezone();

    document.getElementById("submitID").addEventListener("click", () => {
        SignUp();
    });
});

function setregionDropdown() {
    const regionDropdown = document.getElementById("regionID");


    // Populate from array
    regionsList.forEach(item => {
        const option = document.createElement("option");
        option.value = item.value;
        option.textContent = item.lable;
        regionDropdown.appendChild(option);
    });

    regionDropdown.value = "ap";
}

function SignUp() {
    if (!$('#prompt').val()) {
        alert("Please enter a prompt!");
        return;
    }

    if ($("#txtEmail").val() != "") {
        let patt = new RegExp(/^\b[A-Z0-9._%-]+@[A-Z0-9.-]+\.[A-Z]{2,9}\b$/i);
        let res = patt.test($("#txtEmail").val());
        if (res) {
            if (jQuery.inArray($('#txtEmail').val().split("@")[1].toString(), emailArr) !== -1) {
                alert("Oops! Not an official email. Ok, here is a secret - At this point, we are not geared to handle traffic from the million web-based email engines like gmail.com, yahoo.com and the like. So, please give your business email and weÃ¢â‚¬â„¢ll get you signed up in a jiffy!");
                return;
            }
            else {
                showLoader();
                let clientData = {
                    emailId: $("#txtEmail").val(),
                    timeZoneName: timeZoneName,
                    timeZoneValue: timeZoneValue,
                    region: $("select[id=regionID]").val()
                };
                let signupUrl = "";
                switch (clientData.region.toLowerCase()) {
                    case "ap":
                        //signupUrl = "https://api-ap.cflowapps.com/signupcoreapi/signup/createaccount";
                        signupUrl = `${localSignAPIUrl}/signupcoreapi/signup/createaccount`;
                        break;
                    case "me":
                        //signupUrl = "https://api-me.cflowapps.com/signupcoreapi/signup/createaccount";
                        signupUrl = `${localSignAPIUrl}/signupcoreapi/signup/createaccount`;
                        break;
                    case "us":
                        //signupUrl = "https://api-us.cflowapps.com/signupcoreapi/signup/createaccount";
                        signupUrl = `${localSignAPIUrl}/signupcoreapi/signup/createaccount`;
                        break;
                    case "eu":
                        //signupUrl = "https://api-eu.cflowapps.com/signupcoreapi/signup/createaccount";
                        signupUrl = `${localSignAPIUrl}/signupcoreapi/signup/createaccount`;
                        break;
                    default:
                        signupUrl = "";
                        break;
                }
                $.ajax({
                    type: "POST", contentType: "application/json; charset=utf-8", url: signupUrl,
                    data: JSON.stringify(clientData), dataType: "json",
                    success: function (data) {
                        if (data.status.toString().toLowerCase().match("error")) { hideLoader(); alert("Error Occured, Try again Later", "d"); }
                        else if (data.status.toString().toLowerCase().match("exist")) { hideLoader(); alert("Oops! Existing user. Hmmm, either you really love us or you forgot that you already signed up with us. We’ll assume the former and send you some love back. Select the Forgot your password option in the Login screen and get your login back.", "w"); return; }
                        else if (data.status.toString().toLowerCase().match("invalid email")) { hideLoader(); alert("Oops! Unrecognizable email id. You got us! Our advanced AI-based system was unable to decipher the data you entered as an email id. Can you go easy on us and fill in something that is simpler?", "w"); return; }
                        else {
                            let AIData = {
                                email: $("#txtEmail").val(),
                                promptData: $("#prompt").val(),
                                encryptData:data.encValues
                            };
                            $.ajax({
                                type: "POST", contentType: "application/json; charset=utf-8", url: localSignAPIUrl + "/signupcoreapi/SignUp/SaveSignupAIDetails",
                                data: JSON.stringify(AIData), dataType: "json",
                                success: function (response) {

                                    if (data.status.toString().toLowerCase().match("error")) { alert("Error Occured, Try again Later", "d"); return; }
                                    let reg = $("select[id=regionID]").val();
                                    switch (reg.toLowerCase()) {
                                        case "ap":
                                            //window.location = `https://ap.cflowapps.com/cflow/sign-up-landing?id=${encodeURIComponent(data.encValues)}`;
                                            window.location = `${localAngularUrl}/sign-up-landing?id=${encodeURIComponent(data.encValues)}&WL=1&PI=${encodeURIComponent(response.data)}`;

                                            break;
                                        case "us":
                                            //window.location = `https://us.cflowapps.com/cflow/sign-up-landing?id=${encodeURIComponent(data.encValues)}`;
                                            window.location = `${localAngularUrl}/sign-up-landing?id=${encodeURIComponent(data.encValues)}&WL=1&PI=${encodeURIComponent(response.data)}`;
                                            break;
                                        case "eu":
                                            // window.location = `https://eu.cflowapps.com/cflow/sign-up-landing?id=${encodeURIComponent(data.encValues)}`;
                                            window.location = `${localAngularUrl}/sign-up-landing?id=${encodeURIComponent(data.encValues)}&WL=1&PI=${encodeURIComponent(response.data)}`;
                                            break;
                                        case "me":
                                            //window.location = `https://me.cflowapps.com/cflow/sign-up-landing?id=${encodeURIComponent(data.encValues)}`;
                                            window.location = `${localAngularUrl}/sign-up-landing?id=${encodeURIComponent(data.encValues)}&WL=1&PI=${encodeURIComponent(response.data)}`;
                                            break;
                                        default:
                                            window.location = "";
                                            break;
                                    }
                                }
                            });



                        }
                    }, error: function (data) { hideLoader(); alert("Error Occured, Try again Later", "d"); return; }
                });
            }
        }
        else { hideLoader(); alert("Oops! Unrecognizable email id.You got us! Our advanced AI-based system was unable to decipher the data you entered as an email id. Can you go easy on us and fill in something that is simpler?", "w"); return; }
    }
    else { hideLoader(); alert("Oops! Missing email id.We really need your email id to send you some cool stuff, like your login credentials and a secret password.", "w"); return; }
}

function CalcRegByTimezone() {
    var offset = (new Date()).getTimezoneOffset();
    var tz = -offset / 60;
    var timeZoneByRegion = {
        timeZone: tz.toString()
    };
    return $.ajax({
        type: "POST",
        // url: "https://api-ap.cflowapps.com/signupcoreapi/signup/settimezone",
        url: localSignAPIUrl + "/signupcoreapi/SignUp/settimezone",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(timeZoneByRegion),
        dataType: 'json',
        success: function (data) {
            if (data != undefined && data != null) {
                timeZoneName = data[0];
                timeZoneValue = data[1].toLowerCase();
                $("select[id=regionID]").val(data[2].toLowerCase());

            }
        },
        error: function (ex) { console.log(ex); alert("Error occured. Please try again later"); }
    });
}

function showLoader() {
  const loader = document.getElementById("loader");
  loader.classList.remove("d-none");
  loader.classList.add("d-flex");
}

function hideLoader() {
  const loader = document.getElementById("loader");
  loader.classList.remove("d-flex");
  loader.classList.add("d-none");
}