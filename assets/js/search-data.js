// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-projects",
          title: "projects",
          description: "Selected mechanical design, space hardware and mechatronics projects.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-cv",
          title: "cv",
          description: "Experience, education, certifications and projects.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "projects-star-wings",
          title: 'Star Wings',
          description: "Optimus microgravity maneuvering unit / cold-jet backpack for Starship LEO",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_star_wings/";
            },},{id: "projects-lunar-mass-driver-rail-gun-prototypes",
          title: 'Lunar Mass Driver / Rail Gun Prototypes',
          description: "Electromagnetic lunar launch prototypes in SOLIDWORKS, Siemens PLC and ROS 2",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_lunar_mass_driver/";
            },},{id: "projects-3d-printed-laptop-cover-concept",
          title: '3D-Printed Laptop Cover Concept',
          description: "Custom 3D-printed laptop cover featuring lunar mass driver and Tesla Optimus motifs",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_laptop_cover/";
            },},{id: "projects-lunar-boot-design-for-optimus",
          title: 'Lunar Boot Design for Optimus',
          description: "Lunar surface boot / footwear mechanical design concept for Tesla Optimus",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_lunar_boot/";
            },},{id: "projects-arduino-pir-motor-circuit",
          title: 'Arduino PIR Motor Circuit',
          description: "Mechatronics project using a PIR sensor to trigger a motor via direct register manipulation",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_arduino_pir_motor/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%65%6D%61%63%68%6D%65%72@%54%65%73%6C%61.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/oceanbluesky", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/ericmachmer", "_blank");
        },
      },];
