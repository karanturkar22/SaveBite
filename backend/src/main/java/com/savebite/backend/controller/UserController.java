
package com.savebite.backend.controller;

import com.savebite.backend.entity.User;
import com.savebite.backend.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "*")
public class UserController {

    private final UserRepository userRepository;
    private final BCryptPasswordEncoder passwordEncoder =
        new BCryptPasswordEncoder();
    public UserController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @PostMapping("/register")
    public ResponseEntity<?> registerUser(@RequestBody User user) {

        if (userRepository.existsByEmail(user.getEmail())) {
            return ResponseEntity
                    .status(HttpStatus.CONFLICT)
                    .body("Email already registered");
        }

        if (user.getRole() == null || user.getRole().isBlank()) {
    user.setRole("USER");
} else {
    user.setRole(user.getRole().toUpperCase());
}
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        User savedUser = userRepository.save(user);

        return ResponseEntity
        .status(HttpStatus.CREATED)
        .body("User registered successfully!");
    }

@PostMapping("/login")
public ResponseEntity<?> loginUser(@RequestBody User loginUser) {

    User existingUser = userRepository
            .findByEmail(loginUser.getEmail())
            .orElse(null);

    if (existingUser == null) {
        return ResponseEntity
                .status(HttpStatus.UNAUTHORIZED)
                .body("Invalid email or password");
    }

    boolean passwordMatches = passwordEncoder.matches(
            loginUser.getPassword(),
            existingUser.getPassword()
    );

    if (!passwordMatches) {
        return ResponseEntity
                .status(HttpStatus.UNAUTHORIZED)
                .body("Invalid email or password");
    }

   return ResponseEntity.ok(
        java.util.Map.of(
                "message", "Login successful!",
                "id", existingUser.getId(),
                "name", existingUser.getName(),
                "email", existingUser.getEmail()
        )
);
}

}
