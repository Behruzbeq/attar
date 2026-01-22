import React, { Component } from "react";
import { Search } from "lucide-react";
import { UserRound } from "lucide-react";
import { Heart } from "lucide-react";
import { Handbag } from "lucide-react";
import duxi from "../assets/duxi.png";
export default class Navbar extends Component {
  render() {
    return (
      <div>
        <nav>
          <div className="wrap_nav container">
            <img className="w-[]" src={duxi} alt="" width={132} />
            <ul className="nav_list">
              <li>
                <a href="#" className="nav_link">
                  Home
                </a>
              </li>

              <li>
                <a href="#" className="nav_link">
                  Shop
                </a>
              </li>

              <li>
                <a href="#" className="nav_link">
                  About us
                </a>
              </li>

              <li>
                <a href="#" className="nav_link">
                  Services
                </a>
              </li>

              <li>
                <a href="#" className="nav_link">
                  Blog
                </a>
              </li>
            </ul>

            <div className="logo_nav">
              <div>
                <Search className="logo_search" />
              </div>
              <div>
                <UserRound className="logo_user" />
              </div>
              <div>
                <Heart className="logo_heart" />
              </div>
              <div>
                <Handbag className="logo_handbag" />
              </div>
            </div>
          </div>
        </nav>
      </div>
    );
  }
}
