package com.bank.dealpipeline.dto;

import jakarta.validation.constraints.NotBlank;

public class DealRequest {

    @NotBlank
    private String clientName;

    @NotBlank
    private String dealType;

    @NotBlank
    private String sector;

    public String getClientName() {
        return clientName;
    }

    public String getDealType() {
        return dealType;
    }

    public String getSector() {
        return sector;
    }
}
