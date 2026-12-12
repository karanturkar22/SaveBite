
package com.savebite.backend.controller;

import com.savebite.backend.entity.Food;
import com.savebite.backend.repository.FoodRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/foods")
@CrossOrigin(origins = "*")
public class FoodController {

    private final FoodRepository foodRepository;

    public FoodController(FoodRepository foodRepository) {
        this.foodRepository = foodRepository;
    }
 
    // Add new food
    @PostMapping
    public Food addFood(@RequestBody Food food) {
        if (food.getStatus() == null || food.getStatus().isBlank()) {
            food.setStatus("AVAILABLE");
        }
        return foodRepository.save(food);
    }

    // Get all foods
    @GetMapping
    public List<Food> getAllFoods() {
        return foodRepository.findAll();
    }
// Get foods by donor ID
@GetMapping("/donor/{donorId}")
public List<Food> getFoodsByDonorId(@PathVariable Long donorId) {
    return foodRepository.findByDonorId(donorId);
}
    // Get food by ID
   @GetMapping("/{id:[0-9]+}")
    public Food getFoodById(@PathVariable Long id) {
        return foodRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Food not found"));
    }

// Update existing food
@PutMapping("/{id}")
public Food updateFood(
        @PathVariable Long id,
        @RequestBody Food updatedFood) {

    Food existingFood = foodRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Food not found"));

    existingFood.setFoodName(updatedFood.getFoodName());
    existingFood.setDescription(updatedFood.getDescription());
    existingFood.setQuantity(updatedFood.getQuantity());
    existingFood.setLocation(updatedFood.getLocation());
    existingFood.setExpiryDate(updatedFood.getExpiryDate());
    existingFood.setStatus(updatedFood.getStatus());

    return foodRepository.save(existingFood);
}

    // Delete food
    @DeleteMapping("/{id}")
    public String deleteFood(@PathVariable Long id) {
        foodRepository.deleteById(id);
        return "Food deleted successfully";
    }
    // Search food by name
@GetMapping("/search")
public List<Food> searchFood(@RequestParam String name) {
    return foodRepository.findByFoodNameContainingIgnoreCase(name);
}
// Filter food by location
@GetMapping("/location")
public List<Food> getFoodByLocation(@RequestParam String location) {
    return foodRepository.findByLocationContainingIgnoreCase(location);
}
}
