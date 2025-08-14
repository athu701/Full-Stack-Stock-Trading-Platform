import React from "react";
import {render,screen} from "@testing-library/react";
import "@testing-library/jest-dom/extend-expect";
import Hero from "../landing_page/home/Hero";

describe('Hero Component',()=>{
    test("renders hero image",()=>{
        render(<Hero/>);
        const heroImage = screen.getByAltText("Hero Img");
        expect(heroImage).toBeInTheDocument();
        expect(heroImage).toHaveAttribute("src","media/images/homeHero.png");
    });

     test("renders signup button",()=>{
        render(<Hero/>);
        const signupButton = screen.getByRole("button",{name:"/SignUp Now"});
        expect(signupButton).toBeInTheDocument();
        expect(heroImage).toHaveClass("btn-primary");
    });
});
