import "./Skills.css";
import { FaReact, FaPython } from "react-icons/fa";
import { PiFileHtmlBold } from "react-icons/pi";
import { TbFileTypeCss } from "react-icons/tb";
import { RiNodejsLine, RiJavascriptFill } from "react-icons/ri";
import { BiLogoMongodb } from "react-icons/bi";

export default function Skills() {
  return (
    <div className="skills-container">
      <h2>
        My <span className="highlight-text">Skills</span>
      </h2>
      <div className="category-container">
        <div className="skills-category">
          <h4>
            Frontend <span>Skills</span>
          </h4>
          <ul>
            <li>
              React / React Native <FaReact size={25} />
            </li>
            <li>
              HTML <PiFileHtmlBold size={25} />
            </li>
            <li>
              CSS / tailwind CSS <TbFileTypeCss size={25} />
            </li>
            <li>
              JavaScript / typescript <RiJavascriptFill size={25} />
            </li>
          </ul>
        </div>
        <div className="skills-category">
          <h4>
            Backend <span>Skills</span>
          </h4>
          <ul>
            <li>
              node.js <RiNodejsLine size={25} />
            </li>
            <li>
              Mongo DB <BiLogoMongodb size={25} />
            </li>
            <li>
              python <FaPython size={25} />
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
