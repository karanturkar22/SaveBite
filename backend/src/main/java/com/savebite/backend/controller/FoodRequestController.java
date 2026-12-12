
package com.savebite.backend.controller;

import com.savebite.backend.entity.FoodRequest;
import com.savebite.backend.repository.FoodRequestRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/requests")
@CrossOrigin(origins = "*")
public class FoodRequestController {

    private final FoodRequestRepository requestRepository;

    public FoodRequestController(FoodRequestRepository requestRepository) {
        this.requestRepository = requestRepository;
    }

    // Receiver sends a food request
    @PostMapping
    public FoodRequest createRequest(@RequestBody FoodRequest request) {
        request.setStatus("PENDING");
        return requestRepository.save(request);
    }

    // Get all food requests
    @GetMapping
    public List<FoodRequest> getAllRequests() {
        return requestRepository.findAll();
    }

    // Get requests by receiver ID
    @GetMapping("/receiver/{receiverId}")
    public List<FoodRequest> getRequestsByReceiver(
            @PathVariable Long receiverId) {
        return requestRepository.findByReceiverId(receiverId);
    }
    // Donor approves or rejects a food request
@PutMapping("/{id}/status")
public FoodRequest updateRequestStatus(
        @PathVariable Long id,
        @RequestParam String status) {

    if (!status.equalsIgnoreCase("APPROVED")
            && !status.equalsIgnoreCase("REJECTED")) {
        throw new IllegalArgumentException(
                "Status must be APPROVED or REJECTED");
    }

    FoodRequest existingRequest = requestRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Request not found"));

    existingRequest.setStatus(status.toUpperCase());

    return requestRepository.save(existingRequest);
}
}
