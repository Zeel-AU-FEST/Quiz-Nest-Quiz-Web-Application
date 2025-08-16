package com.zeel.QuizApp.Controller;

import com.zeel.QuizApp.Entity.User;
import com.zeel.QuizApp.Repo.UserRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api")
public class SignUpController {

    @Autowired
    private UserRepo userRepository;

    @PostMapping("/signup")
    public String signup(@RequestBody User user) {
        if (userRepository.findByEmail(user.getEmail()).isPresent()) {
            return "User already exists";
        }
        userRepository.save(user);
        return "Sign Up Successful!";
    }
}
